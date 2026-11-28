<?php

namespace App\Http\Controllers;

use App\Helpers\RoleAndPermissionHelper;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Str;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Exception;

abstract class Controller extends RoleAndPermissionHelper
{
    use AuthorizesRequests, ControllerIntercepter, RuleControlController;

    protected ControllerResponse $response;
    protected string $method;

    protected string $model;
    protected string $resource;

    protected string $modelName;
    protected string $pluralModelName;

    public function __construct(
        ?string $model = null,
        ?string $resource = null,
        array|string|null $createRule = null,
        array|string|null $updateRule = null,
        array|string|null $deleteRule = null,
        array|string|null $findRule = null,
        array|string|null $listRule = null,
        array|string|null $searchRule = null,
    ){
        $this->response = new ControllerResponse();

        if ($model && $resource) {
            $this->setCrudRequirements(
                $model,
                $resource,
                $createRule ?? [],
                $updateRule ?? [],
                $deleteRule ?? [],
                $findRule ?? [],
                $listRule ?? [],
                $searchRule ?? []
            );
        }
        $this->boot();
    }

    private function parseProperties(): void{
        $this->modelName = Str::camel(class_basename($this->model));
        $this->pluralModelName = Str::plural($this->modelName);
    }

    private function limit(){
        return (int) request()->input('limit', env('APP_PAGINATION_LIMIT', 20));
    }

    protected function validateData(Request $request, array|string $rules){
        if (is_array($rules)) {
            return $request->validate($rules);
        }
        
        if (is_string($rules) && is_subclass_of($rules, FormRequest::class)) {
            $formRequest = app($rules);
            $formRequest->setContainer(app())
                ->setRedirector(app('redirect'))
                ->setUserResolver(fn () => $request->user())
                ->setRouteResolver(fn () => $request->route())
                ->initialize(
                    $request->query->all(),
                    $request->request->all(),
                    $request->attributes->all(),
                    $request->cookies->all(),
                    $request->files->all(),
                    $request->server->all(),
                    $request->getContent()
                );
            $formRequest->validateResolved();
            return $formRequest->validated();
        }

        throw new Exception('Invalid validation rules provided');
    }

    protected function assertCrudException(bool $crudNotAllowed){
        if($crudNotAllowed){
            throw new Exception("Connot {$this->method} {$this->modelName}");
        }
        return true;
    }

    protected function model(): Model
    {
        $class = $this->model;
        return new $class();
    }

    protected function resource($data): JsonResource
    {
        $class = $this->resource;
        return new $class($data);
    }

    protected function resourceCollection($data)
    {
        $class = $this->resource;
        return $class::collection($data);
    }

    protected function resolveId(Request $request): mixed
    {
        return $request->input($this->model()->getKeyName());
    }

    public function validateQueryFindRequest(Request $request): array
    {
        return $request->validate([
            $this->model()->getKeyName() => 'required|string'
        ]);
    }

    // -------------------------
    // CRUD
    // -------------------------
    public function create(Request $request)
    {
        $this->assertCrud('CREATE');

        $values = $this->validateData($request, $this->createRule);
        $this->creatingIntercepter($values);
        $model = $this->model::create($values);

        return $this->response->success([
            $this->modelName => $this->resource($model)
        ]);
    }

    public function update(Request $request)
    {
        $this->assertCrud('UPDATE');

        $id = $this->resolveId($request);
        $values = $this->validateData($request, $this->updateRule);

        $model = $this->model::findOrFail($id);
        $this->updatingIntercepter($values, $model);
        $model->update($values);

        return $this->response->success([
            $this->modelName => $this->resource($model)
        ]);
    }

    public function delete(Request $request)
    {
        $this->assertCrud('DELETE');

        $this->validateQueryFindRequest($request);
        $id = $this->resolveId($request);

        $model = $this->model::findOrFail($id);
        $model->delete();

        return $this->response->success([
            $this->modelName => $this->resource($model)
        ]);
    }

    public function find(Request $request)
    {
        $this->assertCrud('FIND');

        if(empty($this->findRule)){
            $this->validateQueryFindRequest($request);
            $id = $this->resolveId($request);

            $model = $this->model::findOrFail($id);
        }else{
            $values = $request->validate($this->findRule);
            $model = $this->model::where($values)->firstOrFail();
        }

        return $this->response->success([
            $this->modelName => $this->resource($model)
        ]);
    }

    public function list(Request $request)
    {
        $this->assertCrud('LIST');

        if(empty($this->listRule)){
            $models = $this->model::latest()->paginate($this->limit());
        }else{
            $values = $request->validate($this->searchQueryRules());
            $query = $this->model::query();

            foreach ($values as $field => $value) {
                if ($value !== null && $value !== '') {
                    if (is_array($value)) {
                        if (!empty($value)) {
                            $query->whereIn($field, $value);
                        }
                    } else {
                        $query->where($field, $value);
                    }
                }
            }
            
            $models = $query->latest()->paginate($this->limit());
        }
        
        return $this->response->success([
            $this->pluralModelName => $this->resourceCollection($models)
        ]);
    }

    
    public function search(Request $request)
    {
        $this->assertCrud('SEARCH');

        $filters = $request->validate($this->searchQueryRules());
        $query = $this->model::query();

        $hasNames = Schema::hasColumns((new $this->model)->getTable(), [
            'firstName',
            'lastName'
        ]);

        $query->where(function ($q) use ($filters, $hasNames) {
            foreach ($filters as $field => $value) {
                if ($value === null || $value === '') {
                    continue;
                }

                if (in_array($field, ['firstName', 'lastName']) && $hasNames) {
                    $q->orWhereRaw(
                        "CONCAT_WS(' ', firstName, lastName) LIKE ?",
                        ["%{$value}%"]
                    );

                    continue;
                }

                if (is_array($value)) {
                    foreach ($value as $val) {
                        if (!empty($val)) {
                            $q->orWhere($field, 'LIKE', "%{$val}%");
                        }
                    }

                    continue;
                }

                $q->orWhere($field, 'LIKE', "%{$value}%");
            }
        });

        $models = $query->latest()->paginate($this->limit());

        return $this->response->success([
            $this->pluralModelName => $this->resourceCollection($models)
        ]);
    }
    
    public function set(Request $request)
    {
        $primaryKey = $this->model()->getKeyName();

        if ($request->filled($primaryKey)) {
            return $this->update($request);
        }

        return $this->create($request);
    }

    public function upsert(Request $request)
    {
        /**
         * this will check each attributes and if its an array it will try to build 
         * the modal with it by using the attributes outside of its array content if
         * its not available within
         * eg: {
                termId: 1,
                academicYear: "2025-2026",
                subjectId: "subject-uuid",
                grades: [
                    { studentId: "student-1", grade: 85 },
                    { studentId: "student-2", grade: 72 }
                ]
            }
         * it will become: [{
                    termId: 1,
                    academicYear: "2025-2026",
                    subjectId: "subject-uuid",
                    studentId: "student-1",
                    grade: 85
                },{
                    termId: 1,
                    academicYear: "2025-2026",
                    subjectId: "subject-uuid",
                    studentId: "student-2",
                    grade: 72
                }
         * ]
         */
        $models = DB::transaction(function () use ($request) {

            $primaryKey = $this->model()->getKeyName();

            // Find all array properties that contain records.
            $collections = [];

            foreach ($request->all() as $key => $value) {
                if (is_array($value)) {
                    $collections[$key] = $value;
                }
            }

            if (empty($collections)) {
                throw new Exception('No records provided for upsert.');
            }

            // Shared attributes outside the collections.
            $shared = $request->except(array_keys($collections));

            $savedModels = [];

            foreach ($collections as $collection) {

                foreach ($collection as $item) {

                    if (!is_array($item)) {
                        throw new Exception('Invalid record provided.');
                    }

                    // Merge shared attributes with individual attributes.
                    // Individual attributes take precedence.
                    $data = array_replace($shared, $item);

                    // Determine whether this is a create or update.
                    $id = $data[$primaryKey] ?? null;
                    $isUpdate = $id !== null && $id !== '';

                    $this->assertCrud($isUpdate ? 'UPDATE' : 'CREATE');

                    // Select the appropriate validation rules.
                    $rules = $isUpdate
                        ? $this->updateRule
                        : $this->createRule;

                    if (!is_array($rules)) {
                        throw new Exception(
                            'Upsert requires array-based create and update rules.'
                        );
                    }

                    // Validate this individual record.
                    $values = Validator::make($data, $rules)->validate();

                    if ($isUpdate) {

                        $model = $this->model::findOrFail($id);

                        $this->updatingIntercepter($values, $model);

                        $model->update($values);

                    } else {

                        $this->creatingIntercepter($values);

                        $model = $this->model::create($values);
                    }

                    $savedModels[] = $model;
                }
            }

            return $savedModels;
        });

        return $this->response->success([
            $this->pluralModelName => $this->resourceCollection($models)
        ]);
    }
}
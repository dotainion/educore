
import { useLocation, useNavigate } from 'react-router-dom';
import { useToast } from '../providers/ToastProvider';
import { useProgressReport } from '../providers/ProgressReportProvider';

export const HorizontalWizard = ({steps, showSidebar, onToggleSidebar, children}) => {
    const { toast } = useToast();
    const { students } = useProgressReport();
    
    const location = useLocation();
    const navigate = useNavigate();

    const continues = (step) => {
        navigate(step.route);
    }

    const onClick = (step) => {
        if(!document.querySelector('[data-state=active]')){
            return toast.warning('Click continue to start the report.');
        }

        const form = document.querySelector('form');
        if(!form) return continues(step);

        form.requestSubmit();
        
        setTimeout(() => {
            if(!form?.apiRequest) return;

            form.apiRequest.then(() => {
                continues(step);
            }).catch((error)=>{
                console.log(error);
            });
        }, 500);
    }

    const STEP_WIDTH = 200;
    const STEP_GAP = 8;
    const STEP_SIZE = STEP_WIDTH + STEP_GAP;

    //find the longest path that matches
    const activeIndex = steps.reduce((bestIndex, step, index) => {
        const longest = (bestIndex === -1 || step.route.length > steps[bestIndex].route.length);
        if (location.pathname.endsWith(step.route) && longest) return index;
        return bestIndex;
    }, -1);

    const visibleIndex = activeIndex >= 0 ? activeIndex : 0;

    const totalWidth = steps.length * STEP_SIZE - STEP_GAP;

    return (
        <div className="d-flex align-items-center gap-2">
            {(students.length > 0) && onToggleSidebar && (
                <button
                    onClick={onToggleSidebar}
                    className="btn btn-sm btn-outline-primary"
                >
                    <i className={`bi ${showSidebar ? 'bi-layout-sidebar-inset' : 'bi-layout-sidebar'}`}></i>
                </button>
            )}
            {(activeIndex >= 0) && (
                <div className="overflow-hidden d-none d-sm-block border rounded-3 p-1">
                    <div className="position-relative">
                        <div
                            className="d-flex gap-2"
                            style={{
                                width: 'max-content',
                                paddingInline: 'calc(50% - 95px)',
                                marginLeft: `-${visibleIndex * STEP_SIZE}px`,
                                transform: `translateX(0)`,
                                transition: 'margin-left 0.4s ease',
                            }}
                        >
                            {steps.map((step, index) => {
                                const isActive = activeIndex === index;
                                const isComplete = activeIndex > index;
                                return (
                                    <button
                                        type="button"
                                        data-state={isActive ? 'active' : 'inactive'}
                                        className={`btn text-start px-2 py-1 text-truncate border-0 ${
                                            isActive
                                                ? "border-primary bg-primary-subtle"
                                                : "bg-white opacity-25 wizard-topbar-hover"
                                        }`}
                                        style={{ width: `${STEP_WIDTH}px` }}
                                        onClick={() => onClick(step)}
                                        title={step.description}
                                        key={step.title}
                                    >
                                        <div>
                                            <div className="d-flex align-items-center gap-2 h-100">
                                                <span
                                                    className={`rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0 ${
                                                        isComplete
                                                            ? "bg-success text-white"
                                                            : isActive
                                                                ? "bg-primary text-white"
                                                                : "bg-light text-secondary"
                                                    }`}
                                                    style={{ width: "26px", height: "26px" }}
                                                >
                                                    <i className={`bi ${ isComplete ? "bi-check-lg" : step.icon }`}></i>
                                                </span>
                                                <div className={`small ${ isActive ? "text-primary" : "text-dark"}`}>{step.title}</div>
                                            </div>
                                            <div className="d-none text-secondary text-center mt-1" style={{ fontSize: '11px' }}>{step.description}</div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                    {children}
                </div>
            )}
        </div>
    );
};

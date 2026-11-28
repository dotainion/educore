import { useEffect, useMemo, useRef, useState } from "react"
import { StudentsFilter } from "../components/StudentsFilter"
import { api } from "../service/Api";
import { Dropdown } from "../widgets/Dropdown";
import { AcademicYear } from "../components/AcademicYear";
import { useToast } from "../providers/ToastProvider";

export const GradeEntry = () =>{
    const { toast } = useToast();

    const [students, setStudents] = useState([]);
    const [grades, setGrades] = useState({});
    const [terms, setTerms] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [waiting, setWaiting] = useState(false);
    const [subjectId, setSubjectId] = useState('');
    const [termId, setTermId] = useState('');
    const [academicYear, setAcademicYear] = useState('');
    const [errors, setErrors] = useState([]);

    const onGradeChange = (student, grade) => {
        setGrades((prev)=>({
            ...prev,
            [student.id]: grade
        }));
        setErrors((errs)=>errs.filter((err)=>err !== student.id));
    }

    const remove = (student) =>{
        setStudents((prevs)=>prevs.filter((p)=>p.id !== student.id));
    }

    const clearGrades = () =>{
        setGrades({});
    }

    const payload = useMemo(() => ({
        termId: termId,
        academicYear: academicYear,
        subjectId: subjectId,
        grades: students.map((student) => ({
            studentId: student.id,
            grade: (grades[student.id] === '') || (grades[student.id] === undefined)
                ? null
                : Number(grades[student.id])
        }))
    }), [students, grades, termId, subjectId, academicYear]);

    const isValidated = () =>{
        setErrors([]);

        let messages = [];
        if(!termId) messages.push('term.');
        if(!academicYear) messages.push('academic year');
        if(!subjectId) messages.push('subject');

        if(messages.length) toast.error(`Please select a ${messages.join(', ')}.`)

        const noGrades = payload.grades.filter((g)=>!g.grade && g.grade !== 0);
        setErrors(noGrades.map((g)=>g.studentId));

        if(!messages.length && noGrades.length) toast.error('Please enter a grade.');

        if(!termId || !academicYear || !subjectId) return false;
        return !noGrades.length;
    }

    const save = () =>{
        if(waiting) return toast.warning('Please wait. Loading student records.');
        if(!isValidated()) return;

        api.post('/grade/upsert', payload).then((response)=>{
            console.log(response.data)
            toast.success('Gades saved successfully.');
        }).catch((error)=>{
            console.log(error);
        });
    }

    useEffect(()=>{
        if(!termId || !academicYear || !subjectId) return;
        setWaiting(true);

        api.get('/grade/list', {
            params: {termId, academicYear, subjectId}
        }).then((response)=>{
            let gradeCopy = {};
            students.forEach((student)=>{
                const grade = response.data.grades.find((g)=>g.attributes.studentId === student.id);
                if(grade) gradeCopy[student.id] = grade.attributes.grade;
            });
            setGrades(gradeCopy);
        }).catch((error)=>{
            console.log(error);
        }).finally(()=>setWaiting(false));
    }, [termId, academicYear, subjectId]);

    useEffect(()=>{
        Promise.allSettled([
            api.get('/subject/list').then((response)=>{
                setSubjects(response.data.subjects);
            }).catch((error)=>{
                console.log(error);
            }),
            api.get('/term/list').then((response)=>{
                setTerms(response.data.terms);
            }).catch((error)=>{
                console.log(error);
            })
        ]).finally(()=>setLoading(false));
    }, []);

    return(
        <div className="container-fluid bg-light min-vh-100 py-4">
            <StudentsFilter onChange={setStudents} />

            {students.length > 0 && (
                <>
                    <div className="d-flex flex-wrap gap-2 mt-2 border rounded-2 p-2 bg-white">
                        <Dropdown
                            className="btn btn-sm rounded-3 px-3 btn-outline-primary"
                            placeholder="Select a Term"
                            as="select"
                            value={termId}
                            onChange={e => setTermId(e.value)}
                            options={terms.map((t)=>({label: t.attributes.label, value: t.id}))}
                        />
                        <Dropdown
                            className="btn btn-sm rounded-3 px-3 btn-outline-primary"
                            placeholder="Select a Subject"
                            as="select"
                            value={subjectId}
                            disabled={loading}
                            loading={loading}
                            onChange={e => setSubjectId(e.value)}
                            options={subjects.map((sub)=>({label: sub.attributes.name, value: sub.id}))}
                        />
                        <AcademicYear
                            className="btn btn-sm rounded-3 px-3 btn-outline-primary border-primary"
                            value={academicYear}
                            defaultValue={new Date().getFullYear()}
                            onChange={(option) => setAcademicYear(option.value)}
                        />
                    </div>

                    <div className="d-flex justify-content-end gap-2 mt-4">
                        <button onClick={clearGrades} className="btn btn-sm btn-outline-secondary px-3">
                            Clear Grades
                        </button>
                        <SaveButton onClick={save} disabled={waiting} />
                    </div>
                </>
            )}

            <div className="card border-0 shadow-none mt-3">
                <div className="card-header bg-white py-3">
                    <div className="d-flex justify-content-between align-items-center">
                        <h6 className="mb-0 fw-semibold">
                            Students
                        </h6>
                        <span className="badge text-bg-light">
                            {students.length} Students
                        </span>
                    </div>
                </div>

                <div className="list-group list-group-flush">
                    {students.map((student, index) => (
                        <div className="list-group-item py-3" key={student.id}>
                            <div className="row align-items-center g-3">
                                <div className="col">
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="rounded-circle bg-light d-flex align-items-center justify-content-center flex-shrink-0"
                                            style={{ width: 38, height: 38 }}
                                        >
                                            <span className="fw-semibold text-secondary">{index + 1}</span>
                                        </div>
                                        <div className="min-width-0">
                                            <div className="fw-semibold text-truncate">{student.attributes.fullName}</div>
                                            <small className="text-muted">{student.attributes.gender}</small>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-5 col-md-3">
                                    <div className="d-flex align-items-center gap-3">
                                        <input
                                            type="number"
                                            className={`form-control form-control-sm ${errors.includes(student.id) ? 'is-invalid' : ''}`}
                                            placeholder="Enter grade"
                                            min="0"
                                            max="100"
                                            step="any"
                                            value={grades[student.id] ?? ''}
                                            onChange={(e) => onGradeChange(student, e.target.value)}
                                        />
                                        <button onClick={()=>remove(student)} className="link-danger">
                                            <i className="bi bi-x fs-4"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {students.length > 0 && (
                <div className="d-flex justify-content-end mt-4">
                    <SaveButton onClick={save} disabled={waiting} />
                </div>
            )}
        </div>
    )
}

const SaveButton = ({ onClick, disabled }) =>{
    return(
        <button
            onClick={onClick}
            className="btn btn-sm btn-primary px-3 position-relative"
            disabled={disabled}
        >
            Save
            {disabled && (
                <div className="position-absolute start-0 top-0 w-100 h-100 bg-dark bg-opacity-25" style={{zIndex: 1010}}>
                    <div className="w-100 h-100 d-flex align-items-center justify-content-center">
                        <div className="spinner-border spinner-border-sm text-white" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                </div>
            )}
        </button>
    )
}
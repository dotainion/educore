import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { StudentsFilter } from "../../components/StudentsFilter";
import { useProgressReport } from "../../providers/ProgressReportProvider";
import { routes } from "../../routes/Routes";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../providers/ToastProvider";

export const StudentDetails = () => {
    const { toast } = useToast();
    const { store } = useProgressReport();

    const [students, setStudents] = useState([]);

    const navigate = useNavigate();

    const onSelected = (student) => {
        setStudents((prevs)=>prevs.map((p)=>{
            if(p.id !== student.id) return p;
            return {...p, checked: !student.checked}
        }));
    };

    const onStudentChange = (kids) =>{
        setStudents(kids.map((kid)=>({
            ...kid,
            checked: true
        })));
    }

    const submit = useCallback(()=>{
        if(!students.length){
            return toast.warning('Must select at least one student.');
        }
        navigate(routes.progressReport.absolute().chooseTerm);
    }, [students, toast, routes]);

    useEffect(()=>{
        store.students(students);
    }, [students]);

    useLayoutEffect(()=>{
        window.hasNavError = () => true;

        const continueBtn = document.querySelector('[data-continue=continue]');
        continueBtn.addEventListener('click', submit);

        return () => {
            window.hasNavError = () => false;
            continueBtn.removeEventListener('click', submit);
        }
    }, [submit]);

    return (
        <div>
            <StudentsFilter className="mb-3" onChange={onStudentChange} />

            {students.map((student, index) => (
                <div className="list-group-item py-2" key={student.id}>
                    <div className="row align-items-center g-3">
                        <div className="d-flex align-items-center gap-3">
                            <input
                                type="checkbox"
                                className="pointer"
                                style={{ width: 20, height: 20 }}
                                checked={student.checked}
                                onChange={e => onSelected(student)}
                            />

                            <div
                                className="rounded-circle bg-white d-flex align-items-center justify-content-center flex-shrink-0"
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
                </div>
            ))}
        </div>
    );
};

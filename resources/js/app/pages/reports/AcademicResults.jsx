import { useMemo, useState } from "react";
import { GradeSheet } from "../../components/GradeSheet";
import { useProgressReport } from "../../providers/ProgressReportProvider";

export const AcademicResults = () => {
    const { term } = useProgressReport();

    const [readOnly, setReadOnly] = useState(true);

    const terms = useMemo(() => term ? [term] : [], [term]);

    const onContinue = () =>{
        const continueBtn = document.querySelector('[data-continue=continue]');
        continueBtn.click();
    }

    return (
        <div>
            <div className="mb-4">
                <h3 className="h5 fw-bold mb-1">
                    <i className="bi bi-journal-text text-primary me-2"></i>
                    Academic Results
                </h3>
                <p className="text-secondary small mb-0">Enter marks by subject. The Term 3 final mark is calculated automatically.</p>
            </div>

            <div className="alert alert-info">
                <div className="d-flex gap-2 align-items-start">
                    <i className="bi bi-info-circle fs-5"></i>
                    <h5 className="mb-0">Academic results already entered</h5>
                </div>
                <div className="small">
                    Grades have already been recorded for this student. 
                    You can review and make any necessary changes, 
                    or continue to the next section if everything is correct.
                </div>
                <div className="d-flex gap-2 justify-content-end mt-2">
                    <button
                        onClick={()=>setReadOnly(s=>!s)}
                        className="btn btn-sm btn-secondary rounded-pill px-3 d-flex align-items-center gap-2"
                    >
                        <i
                            className={`bi bi-${readOnly ? 'lock-fill' : 'pencil-fill'}`}
                            style={{ fontSize: '11px' }}
                        ></i>
                        Edit grades
                    </button>
                    <button
                        onClick={onContinue}
                        className="btn btn-sm btn-primary rounded-pill px-3 d-flex align-items-center gap-2"
                    >
                        Continue
                        <i className="bi bi-chevron-right" style={{ fontSize: '11px' }}></i>
                    </button>
                </div>
            </div>

            {term && (
                <GradeSheet
                    terms={terms}
                    readOnly={readOnly}
                />
            )}
        </div>
    )
};


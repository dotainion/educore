
import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { api } from "../../service/Api";
import { useProgressReport } from "../../providers/ProgressReportProvider";
import { Navigate, useNavigate } from "react-router-dom";
import { routes } from "../../routes/Routes";
import { useToast } from "../../providers/ToastProvider";

export const ChooseTerm = () => {
    const { toast } = useToast();
    const { students, term, store } = useProgressReport();

    const [terms, setTerms] = useState([]);

    const navigate = useNavigate();

    const submit = useCallback((e) =>{
        e.stopPropagation();
        if(!term) return toast.error('Please select a term.');
        navigate(routes.progressReport.absolute().startReport);
    }, [navigate, term, toast]);
    
    useLayoutEffect(()=>{
        window.hasNavError = () => true;

        const continueBtn = document.querySelector('[data-continue=continue]');
        continueBtn.addEventListener('click', submit);

        return () => {
            window.hasNavError = () => false;
            continueBtn.removeEventListener('click', submit);
        }
    }, [submit]);

    useEffect(() => {
        api.get('/term/list').then((response) => {
            setTerms(response.data.terms);
        }).catch((error) => {

        });
    }, []);

    if(!students?.length) return (
        <Navigate to={routes.progressReport.absolute().studentDetails} />
    );

    return (
        <div className="row g-2">
            <div className="mb-3">
                <div className="fw-semibold small">Select Academic Terms</div>
                <div className="text-muted small">
                    Choose one or more terms.
                </div>
            </div>

            {terms.map((t) => (
                <div className="col-12 col-sm-4" key={t.id}>
                    <button
                        type="button"
                        className={`btn w-100 h-100 p-3 text-start border ${
                            t.id === term?.id
                                ? 'btn-primary'
                                : 'btn-outline-secondary'
                        }`}
                        onClick={() => store.term(t)}
                        aria-pressed={t.id === term?.id}
                    >
                        <div className="d-flex flex-column align-items-center gap-2 text-center">
                            <i className={`bi bi-calendar-range fs-4`}></i>

                            <span className="fw-semibold">{t.attributes.label}</span>

                            {t.id === term?.id ? (
                                <i className="bi bi-check-circle-fill"></i>
                            ):(
                                <i className="bi bi-circle"></i>
                            )}
                        </div>
                    </button>
                </div>
            ))}
        </div>
    );
};

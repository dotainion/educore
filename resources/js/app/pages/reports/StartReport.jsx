
import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { AcademicYear } from "../../components/AcademicYear";
import { api } from "../../service/Api";
import { useToast } from "../../providers/ToastProvider";
import { useProgressReport } from "../../providers/ProgressReportProvider";
import { routes } from "../../routes/Routes";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../providers/AuthProvider";

export const StartReport = () => {
    const { user } = useAuth();
    const { toast } = useToast();
    const { report, store, students, term } = useProgressReport();

    const [academicYear, setAcademicYear] = useState('');

    const navigate = useNavigate();

    const submit = useCallback((e) => {
        e.preventDefault();

        const data = {
            reportId: report?.id || undefined,
            createdById: user.id,
            termId: report?.attributes?.termId || term.id,
            studentIds: students.map((a)=>({ studentId: a.id })),
            academicYear: academicYear,
            subjectsPassed: report?.attributes?.subjectsPassed || 'pending',
            promotionStatus: report?.attributes?.subjectsPassed || 'pending',
        };

        api.post('/report/upsert', data).then((response)=>{
            if(!response.data.reports.length) return;
            const r = response.data.reports[0];
            store.report(response.data.reports);
            navigate(routes.progressReport.absolute().attendanceBehaviour(r.id));
        }).catch((error)=>{
            toast.error(error);
        });
    }, [report, students, academicYear, store, navigate, toast]);

    useEffect(()=>{
        if(!report) return;
        setAcademicYear(report.attributes.academicYear);
    }, [report]);

    useLayoutEffect(()=>{
        window.hasNavError = () => true;

        const continueBtn = document.querySelector('[data-continue=continue]');
        continueBtn.addEventListener('click', submit);

        return () => {
            window.hasNavError = () => false;
            continueBtn.removeEventListener('click', submit);
        }
    }, [submit]);

    if(!students?.length) return (
        <Navigate to={routes.progressReport.absolute().studentDetails} />
    );

    return (
        <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6">
                <div className="mb-4">
                    <label className="form-label small fw-semibold">
                        Academic Year
                    </label>

                    <div style={{maxWidth: '400px'}}>
                        <AcademicYear
                            parentClassName="w-100"
                            value={academicYear}
                            onChange={(e) => setAcademicYear(e.value)}
                        />
                    </div>

                    <div className="form-text">
                        Enter the academic year for this progress report.
                    </div>
                </div>
            </div>
        </div>
    );
};

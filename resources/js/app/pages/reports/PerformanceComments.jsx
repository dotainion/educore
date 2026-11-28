import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { api } from "../../service/Api";
import { Comment } from "../../components/Comment";
import { useProgressReport } from "../../providers/ProgressReportProvider";
import { useToast } from "../../providers/ToastProvider";
import { useNavigate } from "react-router-dom";
import { routes } from "../../routes/Routes";
import { SubjectsPassedInput } from "../../widgets/SubjectsPassedInput";

export const PerformanceComments = () => {
    const { toast } = useToast();
    const { term, report } = useProgressReport();

    const [grades, setGrades] = useState([]);
    const [comments, setComments] = useState([]);
    const [subjectsPassed, setSubjectsPassed] = useState('');
    const [promotionStatus, setPromotionStatus] = useState('');

    const navigate = useNavigate();

    const terms = useMemo(() => term ? [term] : [], [term]);

    const submit = useCallback((e) => {
        if(!report) return;

        const data = {
            reportId: report.id,
            comments: comments,
        }
        Promise.all([
            api.post('/report/comment/upsert', data),
            api.patch('/report/update', {
                reportId: report.id,
                ...report.attributes,
                subjectsPassed,
                promotionStatus,
            })
        ]).then(()=>{
            navigate(routes.progressReport.absolute().approvalReview(report.id));
        }).catch((error)=>{
            toast.error(error);
        });
    }, [comments, report, toast, terms, subjectsPassed, promotionStatus]);

    const average = useMemo(() => {
        let group = {};

        if(!report){
            terms.forEach((t) =>group[t.id] = {total: 0, percentage: 0, classPercentage: 0, list: []});
            return group;
        }

        terms.forEach((t) => {
            const list = grades.filter((g) => g.attributes.termId === t.id);
            const total = list.reduce((sum, g) => sum + Number(g.attributes.grade || 0), 0);
            const studentGrades = list.filter((g) => g.attributes.studentId === report.attributes.studentId);
            const studentTotal = studentGrades.reduce((sum, g) => sum + Number(g.attributes.grade || 0), 0);
            
            const percentage = studentGrades.length ? (studentTotal / studentGrades.length).toFixed(2) : 0;
            const classPercentage = list.length ? (total / list.length).toFixed(2) : 0;

            group[t.id] = {total, percentage, classPercentage, list};
        });

        return group;
    }, [terms, grades, report]);

    useEffect(()=>{
        if(!report) return;
        setPromotionStatus(report.attributes.promotionStatus);
        setSubjectsPassed(report.attributes.subjectsPassed);
    }, [report]);

    useEffect(()=>{
        api.get('/grade/list', {
            params: { limit: Number.MAX_SAFE_INTEGER }
        }).then((response)=>{
            setGrades(response.data.grades);
        }).catch((error)=>{
            console.log(error);
        });
    }, []);
    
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
            <div className="mb-4">
                <h3 className="h5 fw-bold mb-1">
                    <i className="bi bi-bar-chart-line text-primary me-2"></i>
                    Performance Summary
                </h3>
                <p className="text-secondary small mb-0">Review the calculated student averages and enter the class averages.</p>
            </div>

            <div className="row g-3 mb-4">
                {terms.map(term => (
                    <div className="col-12" key={term.id}>
                        <div className="d-flex align-items-center gap-2">
                            {term.attributes.label} Student Average
                            <div className="d-flex align-items-center gap-1 fw-semibold text-primary">
                                {average[term.id].percentage}
                                <span>%</span>
                            </div>
                        </div>
                        <div className="small text-secondary">
                            Calculated from entered marks 
                            <b className="ms-1">{average[term.id].total}</b>
                        </div>
                    </div>
                ))}
            </div>

            <div className="table-responsive mb-4">
                <table className="table table-bordered align-middle">
                    <thead className="table-light">
                        <tr>
                            <th>Performance Measure</th>
                            {terms.map(term => (
                                <th key={`rows-${term.id}`} className="text-center">{term.attributes.label}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th>Student Average</th>
                            {terms.map(term => (
                                <td className="text-center fw-semibold" key={`ave-${term.id}`}>
                                    {average[term.id].percentage}
                                </td>
                            ))}
                        </tr>
                        <tr>
                            <th>Class Average</th>
                            {terms.map(term => (
                                <td className="text-center fw-semibold" key={`${term.id}-class-avg`}>
                                    {average[term.id].classPercentage}
                                </td>
                            ))}
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="row g-3 mb-5">
                <div className="col-md-6">
                    <div>
                        <label className="form-label fw-semibold">Subjects Passed</label>
                        <SubjectsPassedInput
                            name="subjectsPassed"
                            value={subjectsPassed}
                            onChange={e=>setSubjectsPassed(e.target.value)}
                        />
                        <div className="form-text">A Term 3 final mark of 50 or higher counts as a pass.</div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div>
                        <label className="form-label fw-semibold">Promotion Status</label>
                        <select
                            name="promotionStatus"
                            className="form-select"
                            value={promotionStatus}
                            onChange={e=>setPromotionStatus(e.target.value)}
                        >
                            {[
                                {label: 'N/A', value: 'pending', hidden: true},
                                {label: 'Promoted', value: 'promoted'},
                                {label: 'Not Promoted', value: 'not promoted'}
                            ].map(option => (
                                <option
                                    hidden={option?.hidden}
                                    value={option.value}
                                    key={`${option.value}`}
                                >{option.label}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            <div className="mb-4">
                <h3 className="h5 fw-bold mb-1">
                    <i className="bi bi-chat-square-text text-primary me-2"></i>
                    Comments & Recommendations
                </h3>
                <p className="text-secondary small mb-0">Enter the form teacher's and principal's or dean's comments for each term.</p>
            </div>

            <Comment
                terms={terms}
                commentCallback={setComments}
            />
        </div>
    )
};


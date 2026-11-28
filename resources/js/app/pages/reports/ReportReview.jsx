import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { api } from "../../service/Api";
import { GradeSheet } from "../../components/GradeSheet";
import { Behaviours } from "../../components/Behaviours";
import { Comment } from "../../components/Comment";
import { Signature } from "../../components/Signature";
import { AdditionalNote } from "../../components/AdditionalNote";
import { useProgressReport } from "../../providers/ProgressReportProvider";
import { useNavigate } from "react-router-dom";
import { routes } from "../../routes/Routes";

export const ReportReview = () => {
    const { term, report } = useProgressReport();

    const [grades, setGrades] = useState([]);
    const [attendance, setAttendance] = useState({});

    const navigate = useNavigate();

    const terms = useMemo(() => term ? [term] : [], [term]);

    const submit = (e) => {
        navigate(routes.progressReport.absolute().workspace);
    };

    const average = useMemo(()=>{
        let copy = {};
        terms.forEach((t)=>{
            const list = grades.filter((g)=>g.attributes.termId === term.id);
            const total = list.reduce((sum, g)=>sum + Number(g.attributes.grade || 0), 0);
            const percentage = list.length ? (total / list.length).toFixed(2) : 0;
            copy[t.id] = { total, percentage, list };
        });
        return copy;
    }, [terms, grades]);

    useLayoutEffect(()=>{
        window.hasNavError = () => true;

        const continueBtn = document.querySelector('[data-continue=continue]');
        continueBtn.addEventListener('click', submit);

        return () => {
            window.hasNavError = () => false;
            continueBtn.removeEventListener('click', submit);
        }
    }, [submit]);
    
    if(!report) return null;

    return (
        <div>
            <div className="alert alert-success d-flex gap-2 align-items-start">
                <i className="bi bi-check-circle fs-5"></i>
                <div>
                    <div className="fw-semibold">Report details are ready to review</div>
                    <div className="small">
                        Check the information below before printing. This mock version
                        does not save records to a database.
                    </div>
                </div>
            </div>

            <div className="text-center border rounded-3 p-4 mb-4">
                <h4 className="h4 fw-bold mb-1">Student Report Card</h4>
                <div className="text-secondary">
                    Academic Year {report.attributes.academicYear}
                </div>
            </div>

            <div className="mb-4">
                <h3 className="h5 fw-bold mb-1">
                    <i className="bi bi-person-vcard text-primary me-2"></i>
                    Student Details
                </h3>
            </div>

            <div className="row g-3 mb-4">
                <ReviewValue label="Student Name" value={report.attributes.student.attributes.fullName} />
                <ReviewValue label="Student ID" value={report.attributes.student.id} />
                <ReviewValue label="Class / Form" value={/*selectedClass?.name || report.student.form*/null} />
                <ReviewValue label="Number in Form" value={/*report.attributes.numberInForm'*/null} />
                <ReviewValue label="Academic Year" value={report.attributes.academicYear} />
                <ReviewValue label="Term Period" value={report.attributes.term.attributes.label} />
            </div>

            <div className="mb-4">
                <h3 className="h5 fw-bold mb-1">
                    <i className="bi bi-calendar-check text-primary me-2"></i>
                    Attendance Summary
                </h3>
            </div>

            <div className="table-responsive mb-4">
                <table className="table table-bordered align-middle">
                    <thead className="table-light">
                        <tr>
                            <th>Term</th>
                            <th>Sessions</th>
                            <th>Absent</th>
                            <th>Late</th>
                        </tr>
                    </thead>
                    <tbody>
                        {term && (
                            <tr key={term.id}>
                                <th>{term.attributes.label}</th>
                                <td>{attendance?.sessions || '—'}</td>
                                <td>{attendance?.absent || '—'}</td>
                                <td>{attendance?.late || '—'}</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="mb-4">
                <h3 className="h5 fw-bold mb-1">
                    <i className="bi bi-journal-text text-primary me-2"></i>
                    Academic Results
                </h3>
            </div>

            {term && (
                <GradeSheet
                    terms={terms}
                    gradeCallback={setGrades}
                />
            )}

            <div className="mb-4">
                <h3 className="h5 fw-bold mb-1">
                    <i className="bi bi-bar-chart-line text-primary me-2"></i>
                    Performance Summary
                </h3>
            </div>

            <div className="row g-3 mb-4">
                {term && (
                    <>
                        <ReviewValue
                            key={`stud-average-${term.id}`}
                            label={`${term.attributes.label} Student Average`}
                            value={`${average[term.id].percentage}%`}
                        />
                        <ReviewValue
                            key={`class-average-${term.id}`}
                            label={`${term.attributes.label} Class Average`}
                            //value={report.classAverages[term] ? `${report.classAverages[term]}%` : "—"}
                        />
                    </>
                )}
                <ReviewValue label="Subjects Passed" value={report.attributes.subjectsPassed} />
                <ReviewValue label="Promotion Status" value={report.attributes.promotionStatus} />
            </div>

            <div className="mb-4">
                <h3 className="h5 fw-bold mb-1">
                    <i className="bi bi-person-check text-primary me-2"></i>
                    Behaviour & Profile
                </h3>
            </div>
            
            {term && (
                <Behaviours
                    terms={terms}
                    attendanceCallback={setAttendance}
                    readOnly
                />
            )}

            <div className="mb-4">
                <h3 className="h5 fw-bold mb-1">
                    <i className="bi bi-chat-square-text text-primary me-2"></i>
                    Comments & Recommendations
                </h3>
            </div>

            {term && (
                <Comment terms={terms} readOnly />
            )}

            <div className="mb-4">
                <h3 className="h5 fw-bold mb-1">
                    <i className="bi bi-pen text-primary me-2"></i>
                    Signatures & Approval
                </h3>
            </div>
            
            {term && (
                <Signature terms={terms} readOnly />
            )}

            <div className="mb-4">
                <h3 className="h5 fw-bold mb-1">
                    <i className="bi bi-card-text text-primary me-2"></i>
                    Additional Notes
                </h3>
            </div>

            <AdditionalNote readOnly />
        </div>
    )
};

const ReviewValue = ({ label, value }) => (
    <div className="col-sm-6 col-lg-4">
        <div className="border rounded-3 p-3 h-100">
            <div className="text-secondary small mb-1">{label}</div>
            <div className="fw-semibold text-break">{value || "—"}</div>
        </div>
    </div>
);

import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "../../service/Api";
import { useAuth } from "../../providers/AuthProvider";
import { useNavigate, useParams } from "react-router-dom";
import { useToast } from "../../providers/ToastProvider";
import { Signature } from "../../components/Signature";
import { AdditionalNote } from "../../components/AdditionalNote";
import { useProgressReport } from "../../providers/ProgressReportProvider";
import { routes } from "../../routes/Routes";

export const Approval = () => {
    const { user } = useAuth();
    const { toast } = useToast();
    const { term, report } = useProgressReport();

    const [note, setNote] = useState({});
    const [approvals, setApprovals] = useState({});
    const [scores, setScores] = useState([]);
    const [signatureRespons, setSignatureRespons] = useState([]);

    const params = useParams();
    const navigate = useNavigate();

    const terms = useMemo(() => term ? [term] : [], [term]);

    const scoresKeys = ['Mastery', 'Competent', 'Developing Competence'];

    const saveNote = () =>{
        const data = {
            noteId: note?.id || undefined,
            userId: report.attributes.studentId,
            createdById: user.id,
            referenceId: report.id,
            title: null,
            description: note?.attributes?.description || '',
            category: 'academic',
            visibility: 'private',
            status: 'active',
        }
        return api.post('/note/set', data);
    }

    const saveSignature = () =>{
        let data = {
            reportId: params?.reportId,
            signatures: [],
        }
        terms.forEach((term)=>{
            const inputes = document.querySelector(`[aria-label=${term.attributes.label}]`);
            data.signatures.push({
                approvalId: approvals?.[term.id]?.['approvalId'] || undefined,
                termId: term.id,
                teacher1Signature: inputes.querySelector('[name=teacher1Signature]').value,
                teacher2Signature: inputes.querySelector('[name=teacher2Signature]').value,
                principalSignature: inputes.querySelector('[name=principalSignature]').value,
                deanSignature: inputes.querySelector('[name=deanSignature]').value,
            });
        });
        return api.post('/report/approval/upsert', data);
    }

    const saveScore = () =>{
        let data = {
            createdById: user.id,
            referenceId: report.attributes.studentId,
            reportId: report.id,
            status: 'active',
            scores: [],
        }
        scoresKeys.forEach((key)=>{
            const row = document.querySelector(`[data-score-row="${key}"]`);
            const min = new Number(row.querySelector('[name=min]').value || 0);
            const max = new Number(row.querySelector('[name=max]').value || 0);
            const score = scores.find((s)=>s.attributes.title === key);
            data.scores.push({min, max, scoreId: score?.id || undefined});
        });

        return api.post('/score/upsert', data);
    }

    const submit = useCallback((e) =>{
        e.preventDefault();
        if(!report) return;
        Promise.all([
            saveNote(),
            saveSignature(),
            saveScore(),
        ]).then(([note, approval, score])=>{
            setNote(note.data.note);
            setSignatureRespons(approval.data.approvals);
            setScores(score.data.scores);
            navigate(routes.progressReport.absolute().finalReview(report.id))
        }).catch((error)=>{
            toast.error(error);
        });
    }, [report, toast, note, approvals]);

    const score = useMemo(()=>{
        let copy = {};
        scoresKeys.forEach((s)=>{
            const found = scores.find((a)=>a.attributes.label === s);
            copy[s] = {...(found?.attributes || {title: s, min: 0, max: 0})};
        });
        return copy;
    }, [scores, scoresKeys]);

    useEffect(()=>{
        api.get('/score/list').then((response)=>{
            console.log(response.data.scores);
            setScores(response.data.scores);
        }).catch((error)=>{
            
        });
    }, []);

    return (
        <form onSubmit={submit}>
            <div className="mb-4">
                <h3 className="h5 fw-bold mb-1">
                    <i className="bi bi-pen text-primary me-2"></i>
                    Signatures & Approval
                </h3>
                <p className="text-secondary small mb-0">Record the staff members responsible for each term's report.</p>
            </div>

            <Signature
                terms={terms}
                approvals={signatureRespons}
                approvalCallback={setApprovals}
            />

            <div className="mb-4">
                <h3 className="h5 fw-bold mb-1">
                    <i className="bi bi-card-text text-primary me-2"></i>
                    Additional Notes
                </h3>
                <p className="text-secondary small mb-0">Add any other relevant information or instructions.</p>
            </div>

            <AdditionalNote
                noteResponse={note}
                noteCallback={setNote}
            />

            <div className="border rounded-3 p-3">
                <h4 className="h6 fw-bold mb-3">Grading Scale</h4>
                <div className="table-responsive">
                    <table className="table table-bordered align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th>Level</th>
                                <th>Score Range</th>
                            </tr>
                        </thead>
                        <tbody>
                            {scoresKeys.map(label => (
                                <tr data-score-row={label} key={label}>
                                    <td>{label}</td>
                                    <td>
                                        <div className="d-flex align-items-center gap-2">
                                            <input name="min" type="range" min="0" max="100" defaultValue={score[label].min} />
                                            <input name="max" type="range" min="0" max="100" defaultValue={score[label].max} />
                                            <span className="text-nowrap">{score[label].min}–{score[label].max}%</span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </form>
    )
};
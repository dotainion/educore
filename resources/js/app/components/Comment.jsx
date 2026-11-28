import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { api } from "../service/Api";
import { useProgressReport } from "../providers/ProgressReportProvider";

export const Comment = ({ terms, readOnly, commentCallback }) =>{
    const { report } = useProgressReport();

    const [comments, setComments] = useState({});
    
    const updateComment = () => {
        let coppies = {};
        terms.forEach((t)=>coppies[t.id] = {});
        terms.forEach((t)=>{
            const container = document.querySelector(`[data-comment-container=${t.attributes.value}]`);
            coppies[t.id] = {
                termId: t.id,
                commentId: container.querySelector('[name=commentId]').value || undefined,
                teacherComment: container.querySelector('[name=teacherComment]').value,
                deanComments: container.querySelector('[name=deanComments]').value,
            };
        });
        setComments(coppies);
    };

    useLayoutEffect(()=>{
        commentCallback?.(Object.values(comments));
    }, [report, terms, comments]);

    useEffect(()=>{
        if(!terms?.length || !report) return;
        api.get('/report/comment/list', {
            params: {
                reportId: report.id,
                termId: report.attributes.termId
            }
        }).then((response)=>{
            let commentCopies = {};
            response.data.comments
            terms.forEach((t)=>commentCopies[t.id] = {termId: t.id});
            response.data.comments.forEach((c)=>{
                commentCopies[c.attributes.termId] = {
                    commentId: c.id,
                    teacherComment: c.attributes.teacherComment,
                    deanComments: c.attributes.deanComments,
                };
            });
            setComments(commentCopies);
        }).catch((error)=>{
            console.log(error);
        });
    }, [terms, report]);

    return(
        <div>
            {terms.map(term => (
                <div
                    className="border rounded-3 p-3 mb-3"
                    data-comment-container={term.attributes.value}
                    key={`comments-${term.id}`}
                >
                    <h4 className="h6 fw-bold mb-3">{term.attributes.label}</h4>

                    {readOnly ? (
                        <>
                            <div className="mb-3">
                                <div className="small text-secondary">Form Teacher's Comments</div>
                                <p className="mb-0 text-break">{comments?.[term.id]?.teacherComment}</p>
                            </div>
                            <div>
                                <div className="small text-secondary">Principal's / Dean's Comments</div>
                                <p className="mb-0 text-break">{comments?.[term.id]?.deanComments}</p>
                            </div>
                        </>
                    ):(
                        <div onChange={updateComment} className="row g-3">
                            <input
                                name="commentId"
                                defaultValue={comments?.[term.id]?.commentId || ''}
                                hidden
                                readOnly
                            />
                            <div className="col-lg-6">
                                <div>
                                    <label className="form-label fw-semibold">Form Teacher's Comments</label>
                                    <textarea
                                        name="teacherComment"
                                        className="form-control"
                                        rows="4"
                                        placeholder={`Enter form teacher's comments for ${term.attributes.label}...`}
                                        value={comments?.[term.id]?.teacherComment}
                                    />
                                </div>
                            </div>

                            <div className="col-lg-6">
                                <div>
                                    <label className="form-label fw-semibold">Principal's / Dean's Comments</label>
                                    <textarea
                                        name="deanComments"
                                        className="form-control"
                                        rows="4"
                                        placeholder={`Enter principal's or dean's comments for ${term.attributes.label}...`}
                                        value={comments?.[term.id]?.deanComments}
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            ))}
        </div>
    )
}
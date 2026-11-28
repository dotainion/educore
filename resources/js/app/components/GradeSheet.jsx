import { useEffect, useMemo, useState } from "react";
import { api } from "../service/Api";
import { useProgressReport } from "../providers/ProgressReportProvider";
import { useToast } from "../providers/ToastProvider";

export const GradeSheet = ({ terms, readOnly, subjectCallback, gradeCallback }) =>{
    const { toast } = useToast();
    const { report } = useProgressReport();

    const [subjects, setSubjects] = useState([]);
    const [groupedSubjects, setGroupedSubjects] = useState([]);
    const [grades, setGrades] = useState([]);

    const updateGrade = (subject, term, value) =>{
        if(readOnly) return;
        const copy = grades.find((g)=>{
            return g.attributes.subjectId === subject.id &&
            g.attributes.termId === term.id
        });
        const grade = {
            ...copy,
            attributes: {
                ...copy.attributes,
                grade: new Number(value || 0)
            }
        };
        setGrades(prevs=>prevs.map(g=>g.id !== grade.id ? g : grade));
        api.patch('/grade/update', {
            ...grade,
            gradeId: grade.id,
            grade: new Number(value)
        }).then((response)=>{
            toast.success();
        }).catch((error)=>{
            toast.error(error);
        });
    }

    const groupResponse = (response) =>{
        let groups = {};
        let subjectCopies = [];
        response.data.subjects.forEach((subject)=>{
            groups[subject.attributes.category] = [];
        });
        Object.keys(groups).forEach((key)=>{
            subjectCopies.push({
                subject: key,
                subjects: response.data.subjects.filter((s)=>s.attributes.category === key)
            });
        });
        return subjectCopies;
    }

    const subjectGrade = useMemo(()=>{
        let copies = {};
        terms.forEach((t)=>{
            copies[t.id] = {};
            subjects.forEach((s)=>{
                const grade = grades.find((g)=>{
                    return g.attributes.subjectId === s.id &&
                        g.attributes.termId === t.id;
                });
                if(!grade) return copies[t.id][s.id] = 0;
                copies[t.id][s.id] = grade.attributes.grade;
            });
        });
        return copies;
    }, [subjects, terms, grades]);

    useEffect(()=>{
        api.get('/subject/list').then((response)=>{
            setSubjects(response.data.subjects);
            setGroupedSubjects(groupResponse(response));
            subjectCallback?.(response.data.subjects);
        }).catch((error)=>{

        });
    }, []);

    useEffect(()=>{
        if(!report || !terms.length) return;
        api.get('/grade/list', {
            params: {
                studentId: report.attributes.studentId,
                academicYear: report.attributes.academicYear,
                termId: terms.map((t)=>t.id),
            }
        }).then((response)=>{
            setGrades(response.data.grades);
            gradeCallback?.(response.data.grades);
        }).catch((error)=>{

        });
    }, [report, terms]);

    return(
        <div>
            {groupedSubjects.map(group => (
                <div className="border rounded-3 overflow-hidden mb-4" key={group.subject}>
                    <div className="bg-primary-subtle px-3 py-2 fw-bold small">
                        {group.subject}
                    </div>

                    <div className="table-responsive">
                        <table className="table table-bordered align-middle mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th className="align-middle">Subject</th>
                                    {terms.map((term)=>(
                                        <th
                                            className="text-center"
                                            key={`grade-sheet-term-${term.id}`}
                                        >{term.attributes.label}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {group.subjects.map(subject => (
                                    <tr key={subject.id}>
                                        <td className="fw-medium py-0">{subject.attributes.name}</td>
                                        {terms.map((term)=>(
                                            <td key={`${term.id}-${subject.id}`}>
                                                <input
                                                    type="number"
                                                    min="0"
                                                    max="100"
                                                    step="0.1"
                                                    className={`form-control text-center ${readOnly ? 'shadow-none border-white' : 'border'}`}
                                                    aria-label={`${subject.attributes.name} ${term.attributes.label}`}
                                                    value={subjectGrade?.[term.id]?.[subject.id] || ''}
                                                    onChange={e => updateGrade(subject, term, e.target.value)}
                                                    readOnly={readOnly}
                                                    onFocus={(e) => readOnly ? e.target.blur() : null}
                                                    style={{ cursor: readOnly ? 'default' : 'text'}}
                                                />
                                            </td>
                                        ))}
                                        <td className="d-none text-center fw-bold">0</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ))}
        </div>
    )
}
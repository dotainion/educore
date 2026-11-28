import { Fragment, useEffect, useMemo, useState } from "react";
import { api } from "../service/Api";
import { FormSelect } from "../widgets/FormSelect";
import { useProgressReport } from "../providers/ProgressReportProvider";

export const Behaviours = ({ terms, behaviourCallback, attendanceCallback, readOnly }) =>{
    const { report } = useProgressReport();

    const [behaviour, setBehaviour] = useState();

    const behaviours = [
        {label: 'Attitude to Authority', name: 'attitudeToAuthority'},
        {label: 'Responsibility', name: 'responsibility'},
        {label: 'Co-operation', name: 'coOperation'},
        {label: 'Attitude to Correction', name: 'attitudeToCorrection'},
        {label: 'Leadership', name: 'leadership'},
        {label: 'Deportment', name: 'deportment'},
        {label: 'Sociability', name: 'sociability'},
        {label: 'Initiative', name: 'initiative'},
        {label: 'Conflict Management', name: 'conflictManagement'},
        {label: 'Application', name: 'application'},
    ];
    
    const attendance = useMemo(()=>{
        let copies = {};
        terms.forEach((t)=>{
            copies[t.id] = {
                ...(behaviour?.[t.id] || {}),
                behaviourId: behaviour?.[t.id]?.behaviourId || undefined,
                sessions: behaviour?.[t.id]?.sessions || 0,
                absent: behaviour?.[t.id]?.absent || 0,
                late: behaviour?.[t.id]?.late || 0
            };
        });
        return copies;
    }, [terms, behaviour, report]);

    useEffect(()=>{
        attendanceCallback?.(attendance);
    }, [attendance, attendanceCallback]);

    useEffect(()=>{
        if(!terms?.length || !report) return;
        
        api.get('/report/behaviour/list', {
            params: {
                reportId: report.id,
                termId: terms.map((t)=>t.id)
            }
        }).then((response)=>{
            let copies = {};
            terms.forEach((t)=>{
                const behaviour = response.data.behaviours.find((b)=>{
                    return b.attributes.termId === t.id;
                });
                copies[t.id] = {
                    ...behaviour.attributes,
                    behaviourId: behaviour.id
                };
            });
            setBehaviour(copies);
        }).catch((error)=>{

        });

        behaviourCallback?.(behaviours);
    }, [terms, report]);

    return(
        <div>
            {terms.map(term => (
                <div className="border rounded-3 p-3 mb-3" key={term.id}>
                    <h4 className="h6 fw-bold mb-3">{term.attributes.label}</h4>

                    <div className="row g-3" data-option-label={term.attributes.value}>
                        {behaviours.map(behaviour => (
                            <Fragment key={behaviour.label}>
                                {readOnly ? (
                                    <div className="col-sm-6 col-lg-4">
                                        <div className="border rounded-3 p-3 h-100">
                                            <div className="text-secondary small mb-1">{behaviour.label}</div>
                                            <div className="fw-semibold text-break">{attendance?.[term.id]?.[behaviour.name] || '—'}</div>
                                        </div>
                                    </div>
                                ):(
                                    <div className="col-md-6">
                                        <div>
                                            <FormSelect
                                                label={behaviour.label}
                                                name={behaviour.name}
                                                className="form-select"
                                                defaultValue={attendance?.[term.id]?.[behaviour.name] || ''}
                                            >
                                                <option value="">Not assessed</option>
                                                {[
                                                    'Outstanding',
                                                    'Very Good',
                                                    'Good',
                                                    'Satisfactory',
                                                    'Needs Improvement',
                                                ].map(option => (
                                                    <option key={option} value={option}>{option}</option>
                                                ))}
                                            </FormSelect>
                                        </div>
                                    </div>
                                )}
                            </Fragment>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    )
}
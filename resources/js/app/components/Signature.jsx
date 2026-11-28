import { Fragment, useEffect, useState } from "react";
import { api } from "../service/Api";
import { SignatureInput } from "../widgets/SignatureInput";

export const Signature = ({ approvals: signatureRespons, terms, approvalCallback, readOnly }) =>{
    const [approvals, setApprovals] = useState({});

    const signatures = [
        ['teacher1Signature', 'Form Teacher\'s Signature'],
        ['teacher2Signature', 'Second Form Teacher\'s Signature'],
        ['principalSignature', 'Principal\'s Signature'],
        ['deanSignature', 'Dean\'s Signature'],
    ];

    const updateSignature = (e, term, field) =>{
        setApprovals((prevs)=>({
            ...prevs,
            [term.id]: {
                ...prevs[term.id],
                [field]: e.target.value
            }
        }));
    }

    const parseResponse = (approvals) =>{
        let copies = {};
        terms.forEach((t)=>{
            copies[t.id] = {};
            approvals.forEach((a)=>{
                copies[t.id] = {
                    approvalId: a.id,
                    teacher1Signature: a.attributes.teacher1Signature,
                    teacher2Signature: a.attributes.teacher2Signature,
                    principalSignature: a.attributes.principalSignature,
                    deanSignature: a.attributes.deanSignature
                }
            });
        });
        return copies;
    }

    useEffect(()=>{
        if(!signatureRespons?.length) return;
        parseResponse(signatureRespons);
    }, [signatureRespons]);

    useEffect(()=>{
        if(!terms?.length) return;
        api.get('/report/approval/list').then((response)=>{
            const copies = parseResponse(response.data.approvals);
            setApprovals(copies);
            approvalCallback?.(copies);
        }).catch((error)=>{

        });
    }, [terms]);

    return(
        <div>
            {terms.map(term => (
                <div className="border rounded-3 p-3 mb-4" key={term.id}>
                    <h4 className="h6 fw-bold mb-3">{term.attributes.label}</h4>

                    <div className="row g-3" aria-label={term.attributes.label}>
                        {signatures.map(([field, label]) => (
                            <Fragment key={field}>
                                {readOnly ? (
                                    <div className="col-sm-6 col-lg-4">
                                        <div className="border rounded-3 p-3 h-100">
                                            <div className="text-secondary small mb-1">{label}</div>
                                            <div className="fw-semibold text-break">{approvals[term.id]?.[field] || ''}</div>
                                        </div>
                                    </div>
                                ):(
                                    <div className="col-md-6" key={field}>
                                        <div>
                                            <label className="form-label fw-semibold">{label}</label>
                                            <input
                                                id=""
                                                name={field}
                                                type="text"
                                                className="form-control"
                                                placeholder="Enter staff name or signature reference"
                                                value={approvals[term.id]?.[field] || ''}
                                                onChange={e=>updateSignature(e, term, field)}
                                            />
                                            <SignatureInput
                                            />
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
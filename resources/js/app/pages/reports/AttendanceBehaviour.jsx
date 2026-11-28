import { useCallback, useEffect, useMemo, useState } from "react";
import { Behaviours } from "../../components/Behaviours";
import { Form } from "../../widgets/Form";
import { FormInput } from "../../widgets/FormInput";
import { useProgressReport } from "../../providers/ProgressReportProvider";
import { api } from "../../service/Api";

export const AttendanceBehaviour = () => {
    const { term, report } = useProgressReport();

    const [behaviour, setBehaviour] = useState();
    const [behaviours, setBehaviours] = useState([]);
    const [attendance, setAttendance] = useState({});

    const attendanceKeys = ['sessions', 'absent', 'late'];

    const terms = useMemo(() => term ? [term] : [], [term]);

    const payload = useCallback(() =>{
        let loads = {
            termId: term.id,
            reportId: report.id
        };
        
        const inputContainer = document.querySelector(`[aria-label="${term.attributes.value}"]`);
        attendanceKeys.forEach((s)=>{
            const input = inputContainer.querySelector(`[name=${s}]`);
            loads[s] = input.value;
        });

        const selectContainer = document.querySelector(`[data-option-label="${term.attributes.value}"]`);
        behaviours.forEach((b)=>{
            const select = selectContainer.querySelector(`[name=${b.name}]`);
            loads[b.name] = select.value;
        });

        return loads;
    }, [term, behaviours, report]);

    useEffect(()=>{
        if(!term || !report) return;
        api.get('/report/behaviour/find', {
            params: {
                reportId: report.id,
                termId: term.id,
            }
        }).then((response)=>{
            setBehaviour(response.data.behaviour);
        }).catch((error)=>{
            console.log(error)
        });
    }, [report, term]);

    return (
        <Form
            data={behaviour}
            payload={payload}
            action="/report/behaviour/set"
            method="POST"
        >
            <div className="mb-4">
                <h3 className="h5 fw-bold mb-1">
                    <i className="bi bi-calendar-check text-primary me-2"></i>
                    Attendance Record
                </h3>
                <p className="text-secondary small mb-0">Enter the student's attendance for each term.</p>
            </div>

            <div className="table-responsive mb-5">
                <table className="table table-bordered">
                    <thead className="table-light">
                        <tr>
                            <th>Term</th>
                            <th>Sessions</th>
                            <th>Days Absent</th>
                            <th>Times Late</th>
                        </tr>
                    </thead>
                    <tbody>
                        {term && (
                            <tr aria-label={term.attributes.value}>
                                <th>{term.attributes.label}</th>
                                {attendanceKeys.map(field => (
                                    <td key={field}>
                                        <FormInput
                                            name={field}
                                            type="number"
                                            min="0"
                                            className="form-control"
                                            ariaLabel={`${term.attributes.value} ${field}`}
                                            defaultValue={attendance?.[term.id]?.[field] || ''}
                                            onChange={event =>{}}
                                        />
                                    </td>
                                ))}
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="mb-4">
                <h3 className="h5 fw-bold mb-1">
                    <i className="bi bi-person-check text-primary me-2"></i>
                    Student Behaviour & Profile
                </h3>
                <p className="text-secondary small mb-0">Select a rating for each behaviour in every term. Leave fields blank when not assessed.</p>
            </div>

            {term && (
                <Behaviours
                    terms={terms}
                    behaviourCallback={setBehaviours}
                    attendanceCallback={setAttendance}
                />
            )}
        </Form>
    )
};

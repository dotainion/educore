import { useEffect, useState } from "react";
import { api } from "../service/Api";
import { useProgressReport } from "../providers/ProgressReportProvider";

export const AdditionalNote = ({ note: noteResponse, noteCallback, readOnly }) =>{
    const { report } = useProgressReport();

    const [note, setNote] = useState();
    const [description, setDescription] = useState('');

    const onChange = (value) =>{
        setDescription(value);
        if(note) {
            return noteCallback?.({
                ...note,
                attributes: {
                    ...note.attributes,
                    description: value
                }
            });
        }
        else noteCallback?.({attributes: { description: value }});
    }

    useEffect(()=>{
        if(!noteResponse?.length) return;
        setNote(noteResponse);
    }, [noteResponse]);

    useEffect(()=>{
        if(!report) return;
        api.get('/note/find', {
            params: { referenceId: report.id }
        }).then((response)=>{
            setNote(response.data.note);
            setDescription(response.data.note.attributes.description);
            noteCallback?.(response.data.note);
        }).catch((error)=>{

        });
    }, [report]);

    if(readOnly) return (
        <div className="border rounded-3 p-3 text-break">
            {description || 'No additional notes.'}
        </div>
    )

    return(
        <div>
            <label className="form-label fw-semibold">General Notes</label>
            <textarea
                name="description"
                className="form-control mb-4"
                rows="4"
                placeholder="Enter additional information..."
                value={description}
                onChange={e => onChange(e.target.value)}
            />
        </div>
    )
}
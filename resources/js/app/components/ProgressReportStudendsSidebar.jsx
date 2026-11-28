import { useProgressReport } from "../providers/ProgressReportProvider"

export const ProgressReportStudendsSidebar = () =>{
    const { students, showSidebar, onToggleSidebar, student, setStudent } = useProgressReport();

    if(!students.length || !showSidebar) return null;
    return(
        <>
            <div
                className="position-fixed top-0 start-0 p-3 bg-white vh-100 overflow-auto"
                style={{
                    zIndex: 1047,
                    width: "260px",
                    minWidth: "260px",
                }}
            >
                <li className="list-group-item text-truncate">
                    <h4 className="mb-0 fs-5">Students</h4>
                </li>
                <hr></hr>
                <ul className="list-group">
                    {students.map((kid)=>(
                        <li
                            onClick={()=>setStudent(kid)}
                            className={`list-group-item list-group-item-action text-truncate ${
                                student?.id === kid.id ? 'active' : ''
                            }`}
                            key={kid.id}
                        >
                            {kid.attributes.fullName}
                        </li>
                    ))}
                </ul>
            </div>
            <div
                onClick={onToggleSidebar}
                className="position-absolute top-0 start-0 bg-dark bg-opacity-10 vh-100 w-100"
                style={{zIndex: 1046}}
            ></div>
        </>
    )
}
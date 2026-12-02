import { useProgressReport } from "../providers/ProgressReportProvider"
import { BaseSidebar } from "./BaseSidebar";

export const ProgressReportStudendsSidebar = () =>{
    const { students, showSidebar, onToggleSidebar, student, setStudent } = useProgressReport();

    return (
        <BaseSidebar
            header="Students"
            show={students.length && showSidebar}
            onClose={onToggleSidebar}
            onItemClick={(kid)=>setStudent(kid)}
            onIsActive={(menu)=>student?.id === menu.id}
            menus={students.map((s)=>({...s, label: s.attributes.fullName}))}
        />
    )
}
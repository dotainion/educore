import { createContext, Fragment, useContext, useEffect, useState } from "react";
import { useToast } from "./ToastProvider";
import { api } from "../service/Api";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "./AuthProvider";

const Context = createContext();

export const useProgressReport = () => useContext(Context);

export const ProgressReportProvider = ({ children }) => {
    const { user } = useAuth();
    const { toast } = useToast();

    const [term, setTerm] = useState();
    const [student, setStudent] = useState();
    const [students, setStudents] = useState([]);
    const [report, setReport] = useState();
    const [reports, setReports] = useState([]);
    const [showSidebar, setShowSidebar] = useState(false);
    const [loading, setLoading] = useState(false);

    const location = useLocation();
    const navigate = useNavigate();
    const params = useParams();

    const store = {
        students: setStudents,
        report: (args) => {
            if(!args?.length) return console.error('No report captured.');
            setReports((prevs)=>[...args, ...prevs]);
        },
        selectReport: setReport,
        term: setTerm,
    }

    const onToggleSidebar = () =>{
        setShowSidebar(!showSidebar);
    }

    const hasNavigationError = (state, message) => {
        if(state) {
            return window.hasNavError = () => {
                toast.warning(message || 'There is an error.');
                return true;
            }
        }
        window.hasNavError = () => false;
    }

    const values = {
        loading,
        store,
        term,
        students,
        hasNavigationError,
        report,
        reports,
        showSidebar,
        onToggleSidebar,
        student,
        setStudent
    }

    useEffect(()=>{
        if(!params?.reportId || !reports.length) return;
        const found = reports.find((r)=>r.id === params.reportId);
        if(found) setReport(found);
        else setReport(reports[0]);
    }, [reports, params?.reportId]);

    useEffect(()=>{
        if(!report) return;
        api.get('/term/find', {
            params: { termId: report.attributes.termId }
        }).then((response)=>{
            setTerm(response.data.term);
        }).catch((error)=>{
            console.log(error);
        });
    }, [report]);

    useEffect(()=>{
        setLoading(true);
        api.get('/report/list', {
            params: {
                createdById: user.id,
                status: 'draft'
            }
        }).then((response)=>{
            setReports(response.data.reports);
        }).catch((error)=>{
            console.log(error);
        }).finally(()=>setLoading(false));
    }, []);

    useEffect(()=>{
        if(location.pathname.includes(':reportId') && report){
            navigate(location.pathname.replace(':reportId', report.id));
        }
    }, [report]);

    return(
        <Context.Provider value={values}>
            <Fragment key={report?.id}>
                {children}
            </Fragment>
        </Context.Provider>
    )
}
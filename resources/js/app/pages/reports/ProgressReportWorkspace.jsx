
import { useEffect, useState } from 'react';
import { routes } from "../../routes/Routes";
import { RecentActivity } from '../../components/RecentActivity';
import { api } from '../../service/Api';
import { Link } from 'react-router-dom';
import { AcademicYear } from '../../components/AcademicYear';
import { useAuth } from '../../providers/AuthProvider';

export const ProgressReportWorkspace = () => {
    const { user } = useAuth();

    const [terms, setTerms] = useState([]);
    const [academicYear, setAcademicYear] = useState();
    const [reports, setReports] = useState([]);
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('');
    const [selectedTermId, setSelectedTermId] = useState('');
    const [loading, setLoading] = useState(true);

    const stats = [
        {
            label: 'Draft Projects',
            value: reports.filter(p => p.status === 'Draft').length,
            description: 'Saved for later',
            color: 'secondary',
            background: 'bg-secondary-subtle'
        },{
            label: 'In Progress',//todo, not sue to keep yet.. 
            value: reports.filter(p => p.status === 'In Progress').length,
            description: 'Currently being worked on',
            color: 'primary',
            background: 'bg-primary-subtle'
        },{
            label: 'Pending Review',//todo, not sue to keep yet.. 
            value: reports.filter(p => p.status === 'Pending Review').length,
            description: 'Awaiting approval',
            color: 'warning',
            background: 'bg-warning-subtle'
        },{
            label: 'Published',
            value: reports.filter(p => p.status === 'Published').length,
            description: 'Completed projects',
            color: 'success',
            background: 'bg-success-subtle'
        }
    ];

    const getProgress = project => {
        return 0;
    };

    const getStatusClass = status => {
        const classes = {
            'Draft': 'bg-secondary-subtle text-secondary',
            'Published': 'bg-success-subtle text-success'
        };

        return classes[status] || 'bg-secondary-subtle text-secondary';
    };

    const publish = project => {
        api.post('/report/update', {...project.attributes, status: 'publish'}).then((response)=>{
            const copy = response.data.report;
            setReports((prevs)=>prevs.map((r)=>copy.id !== r.id ? r : copy));
        }).catch((error)=>{

        });
    };

    const remove = project => {
        api.delete('/report/delete', {params: {reportId: project.id}}).then((response)=>{
            setReports((prevs)=>prevs.filter((r)=>response.data.report.id !== r.id));
        }).catch((error)=>{

        });
    };

    useEffect(()=>{
        api.get('/term/list').then((response)=>{
            setTerms(response.data.terms);
            setSelectedTermId(response.data.terms[0].id);
        }).catch((error)=>{

        });
    }, []);

    useEffect(()=>{
        setLoading(true);
        api.get('/report/list', {
            params: {
                createdById: user.id,
                termId: selectedTermId,
                academicYear: academicYear,
                //subjectsPassed: undefined,
                //promotionStatus: undefined,
                status: status
            }
        }).then((response)=>{
            setReports(response.data.reports);
        }).catch((error)=>{

        }).finally(()=>setLoading(false));
    }, [selectedTermId, user, status]);

    return (
        <div className="container-fluid py-3 py-lg-4">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
                <div>
                    <div className="d-flex align-items-center gap-2 mb-1">
                        <h4 className="fw-bold mb-0">
                            Progress Reports
                        </h4>
                        <span className="badge bg-primary-subtle text-primary">
                            {reports.length} Projects
                        </span>
                    </div>
                    <p className="text-secondary small mb-0">
                        Manage student reporting projects and track progress.
                    </p>
                </div>
                <Link
                    to={routes.progressReport.absolute().studentDetails}
                    className="btn btn-sm btn-primary d-flex align-items-center justify-content-center gap-2"
                >
                    <i className="bi bi-plus-lg"></i>
                    New Progress Report
                </Link>
            </div>

            {/* REPORTING PERIOD */}
            <div className="d-flex flex-wrap align-items-center gap-2 mb-4">
                <div>
                    <AcademicYear
                        sm={true}
                        useCurrentDefaultAcademicYear
                        value={academicYear}
                        onChange={a=>setAcademicYear(a.value)}
                    />
                </div>
                <span className="small text-secondary">Reporting Period</span>
                <select
                    className="form-select form-select-sm w-auto"
                    value={selectedTermId}
                    onChange={e => setSelectedTermId(e.target.value)}
                >
                    {terms.map((term)=>(
                        <option value={term.id} key={term.id}>{term.attributes.label}</option>
                    ))}
                </select>
            </div>

            {/* OVERVIEW */}
            <div className="d-flex flex-wrap gap-3">
                {stats.map((stat)=>(
                    <div className="d-flex gap-1 text-muted" title={stat.description} key={stat.label}>
                        <div className="d-flex align-items-center justify-content-center">
                            <div className={`p-1 bg-${stat.color} rounded-circle`}></div>
                        </div>
                        <small>{stat.label} <b>{stat.value}</b></small>
                    </div>
                ))}
            </div>

            {/* MAIN CONTENT */}
            <div className="row g-4 mt-0">
                <div className="col-12 col-lg-8">
                    {/* PROJECT HEADER */}

                    <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-3">
                        <div>
                            <h5 className="fw-bold mb-1">
                                Reporting Projects
                            </h5>
                            <p className="text-secondary small mb-0">
                                Your active and completed reporting work.
                            </p>
                        </div>

                        <div className="position-relative">
                            <i className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-secondary"></i>
                            <input
                                type="search"
                                className="form-control ps-5"
                                placeholder="Search projects..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="d-flex gap-2 overflow-auto pb-2 mb-3">
                        {[
                            {label: 'All Projects', value: ''},
                            {label: 'Draft', value: 'draft'},
                            {label: 'In Progress', value: 'pending'},
                            {label: 'Pending Review', value: 'pending-review'},
                            {label: 'Published', value: 'published'}
                        ].map(stat => (
                            <button
                                key={stat.label}
                                type="button"
                                className={`btn btn-sm flex-shrink-0 btn-${status === stat.value ? 'primary' : 'outline-secondary'}`}
                                onClick={() => setStatus(stat.value)}
                            >
                                {stat.label}
                                {stat.value === '' && (
                                    <span className="ms-1">({reports.length})</span>
                                )}
                            </button>
                        ))}

                    </div>

                    {/* PROJECT LIST */}
                    {loading ? (
                        <div className="d-flex align-items-center justify-content-center">
                            <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                        </div>
                    ) : (
                        <div className="d-flex flex-column gap-3">
                            {reports.map(report => (
                                <div className="card border-0 shadow-sm" key={report.id}>
                                    <div className="card-body p-3 p-md-4">
                                        <div className="d-flex justify-content-between gap-2">
                                            <button
                                                type="button"
                                                className="btn btn-link p-0 text-start text-decoration-none text-body"
                                                onClick={() => null}
                                            >
                                                <div className="d-flex align-items-center gap-3">
                                                    <span className="rounded bg-primary-subtle text-primary p-2">
                                                        <i className="bi bi-folder2-open fs-4"></i>
                                                    </span>
                                                    <div>
                                                        <h6 className="fw-bold mb-1">
                                                            Report Name
                                                        </h6>
                                                        <span className="small text-secondary">
                                                            {report.attributes.student?.attributes?.class?.attributes?.name}
                                                            {' · '}
                                                            {report.attributes.term.attributes.label}
                                                            {' · '}
                                                            {report.attributes.academicYear}
                                                        </span>
                                                    </div>

                                                </div>
                                            </button>

                                            <div className="dropdown">
                                                <button
                                                    type="button"
                                                    className="btn btn-light btn-sm"
                                                    data-bs-toggle="dropdown"
                                                    aria-expanded="false"
                                                >
                                                    <i className="bi bi-three-dots-vertical"></i>
                                                </button>

                                                <ul className="dropdown-menu dropdown-menu-end shadow-sm">
                                                    <li>
                                                        <Link
                                                            to={routes.progressReport.absolute().attendanceBehaviour(report.id)}
                                                            className="dropdown-item"
                                                        >
                                                            <i className="bi bi-folder2-open me-2"></i>
                                                            Edit Report
                                                        </Link>
                                                    </li>
                                                    {report.attributes.status !== 'Published' && (
                                                        <li>
                                                            <button
                                                                className="dropdown-item"
                                                                onClick={() => {
                                                                }}
                                                            >
                                                                <i className="bi bi-info-circle me-2"></i>
                                                                Project details
                                                            </button>
                                                        </li>
                                                    )}

                                                    <li><hr className="dropdown-divider" /></li>
                                                    <li>
                                                        <button onClick={() => remove(report)} className="dropdown-item text-danger">
                                                            <i className="bi bi-trash me-2"></i>
                                                            Delete project
                                                        </button>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>

                                        <div className="d-flex flex-wrap align-items-center gap-3 mt-3">
                                            <span className="small text-secondary">
                                                <i className="bi bi-people me-1"></i>
                                                N/A Students
                                            </span>
                                            <span className="small text-secondary">
                                                <i className="bi bi-check2-circle me-1"></i>
                                                N/A Completed
                                            </span>
                                            <span className={`badge rounded-pill ${getStatusClass(report.attributes.status)}`}>
                                                {report.attributes.status}
                                            </span>
                                        </div>

                                        <div className="mt-3">
                                            <div className="d-flex justify-content-between mb-2">
                                                <span className="small text-secondary">
                                                    Report completion
                                                </span>
                                                <span className="small fw-semibold">
                                                    {getProgress(report)}%
                                                </span>
                                            </div>
                                        </div>

                                        <div className="d-flex
                                            flex-wrap justify-content-between
                                            align-items-center gap-2 mt-3 pt-3 border-top">

                                            <span className="small text-secondary">
                                                <i className="bi bi-clock me-1"></i>
                                                Updated {report.attributes.updatedAt}
                                            </span>

                                            <div className="d-flex gap-2">
                                                {report.attributes.status === 'pending-review' && (
                                                    <button
                                                        onClick={() => publish(report)}
                                                        className="btn btn-sm btn-outline-success"
                                                    >
                                                        Publish
                                                    </button>
                                                )}

                                                <Link
                                                    to={routes.progressReport.absolute().attendanceBehaviour(report.id)}
                                                    className="btn btn-sm btn-outline-primary px-3"
                                                >
                                                    Continue
                                                    <i className="bi bi-arrow-right ms-2"></i>
                                                </Link>

                                            </div>

                                        </div>

                                    </div>
                                </div>
                            ))}

                            {reports.length === 0 && (
                                <div className="card border-0 shadow-sm">
                                    <div className="card-body text-center py-5">
                                        <i className="bi bi-folder2-open fs-1 text-secondary"></i>
                                        <h6 className="fw-bold mt-3">
                                            No reporting projects found
                                        </h6>
                                        <p className="text-secondary small">
                                            Try another search or create a new project.
                                        </p>
                                        <Link
                                            to={routes.progressReport.absolute().studentDetails}
                                            className="btn btn-primary btn-sm px-4"
                                        >
                                            <i className="bi bi-plus-lg me-2"></i>
                                            Create Project
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <div className="col-12 col-lg-4">
                    {/* CREATE PROJECT */}
                    <div className="card border-0 shadow-sm mb-4">
                        <div className="card-body p-3 p-md-4">
                            <div className="d-flex gap-3">
                                <div className="rounded bg-primary-subtle text-primary d-inline-flex p-2 mb-3">
                                    <i className="bi bi-file-earmark-plus fs-4"></i>
                                </div>
                                <h6 className="fw-bold">
                                    Start a new reporting project
                                </h6>
                            </div>
                            <p className="text-secondary small">
                                Set up a reporting project for a class
                                and begin recording student progress.
                            </p>
                            <Link
                                to={routes.progressReport.absolute().studentDetails}
                                className="btn btn-primary btn-sm w-100"
                            >
                                <i className="bi bi-plus-lg me-2"></i>
                                Create New Project
                            </Link>
                        </div>
                    </div>

                    {/* REPORTING WORKFLOW */}
                    <div className="card border-0 shadow-sm mb-4">
                        <div className="card-body p-3 p-md-4">
                            <h6 className="fw-bold mb-3">
                                Reporting workflow
                            </h6>
                            {[
                                ['1', 'Create project', 'Select a class and students.'],
                                ['2', 'Complete reports', 'Record academic and personal progress.'],
                                ['3', 'Review and submit', 'Check reports before submission.'],
                                ['4', 'Publish reports', 'Make completed reports available.']
                            ].map(([number, title, description]) => (
                                <div className="d-flex gap-3 mb-3" key={number}>

                                    <span className="rounded-circle
                                        bg-primary-subtle text-primary
                                        d-flex align-items-center
                                        justify-content-center flex-shrink-0"
                                        style={{ width: '30px', height: '30px' }}>
                                        {number}
                                    </span>

                                    <div>
                                        <div className="small fw-semibold">
                                            {title}
                                        </div>
                                        <div className="small text-secondary">
                                            {description}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <RecentActivity />
                </div>
            </div>
        </div>
    );
};

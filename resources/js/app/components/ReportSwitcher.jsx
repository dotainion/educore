
import { useState } from "react";
import { useProgressReport } from "../providers/ProgressReportProvider";
import { useLocation } from "react-router-dom";
import { routes } from "../routes/Routes";

export const ReportSwitcher = () => {
    const { reports, report, store } = useProgressReport();
    const [expanded, setExpanded] = useState(false);

    const location = useLocation();

    const including = [
        routes.progressReport.workspace,
        routes.progressReport.studentDetails,
        routes.progressReport.chooseTerm,
        routes.progressReport.startReport
    ];

    if(including.includes(location.pathname)) return null;

    return (
        <div
            className="position-sticky order rounded-3 bg-white mb-3"
            style={{top: '70px'}}
        >
            <button
                type="button"
                className="btn border-0 w-100 text-start px-3 py-1"
                onClick={() => setExpanded(prev => !prev)}
            >
                <div className="d-flex align-items-center justify-content-between gap-3">

                    <div className="d-flex align-items-center gap-3 min-w-0">
                        <div className="rounded-3 bg-primary bg-opacity-10 text-primary px-2">
                            <i className="bi bi-folder2-open fs-5"></i>
                        </div>

                        <div className="min-w-0">
                            <div className="d-flex align-items-center gap-2">
                                <span className="fw-semibold">
                                    Open Reports
                                </span>

                                <span className="badge bg-light text-secondary border">
                                    {reports?.length || 0}
                                </span>
                            </div>

                            <div className="small text-muted text-truncate">
                                Currently working on: {report?.attributes?.student?.attributes?.fullName || "No report selected"}
                            </div>
                        </div>
                    </div>

                    <div className="d-flex align-items-center gap-2 flex-shrink-0">
                        <span className="small text-primary fw-semibold d-none d-sm-inline">
                            {expanded ? "Hide reports" : "View reports"}
                        </span>

                        <i className={`bi ${expanded ? "bi-chevron-up" : "bi-chevron-down"} text-muted`}></i>
                    </div>

                </div>
            </button>

            {/* Expandable Content */}
            {expanded && (
                <div className="border-top p-3">

                    <div className="small fw-semibold text-muted mb-3">
                        SWITCH BETWEEN REPORTS
                    </div>

                    {reports?.length > 0 ? (
                        <div className="row g-2 overflow-auto" style={{maxHeight: '60vh'}}>
                            {reports.map((item) => {
                                const isActive = item.id === report?.id;

                                return (
                                    <div className="col-12 col-md-6" key={item.id}>
                                        <button
                                            type="button"
                                            className={`btn w-100 text-start border rounded-3 p-3 ${
                                                isActive
                                                    ? "border-primary bg-primary bg-opacity-10"
                                                    : "bg-white"
                                            }`}
                                            onClick={() => {
                                                if (!isActive) {
                                                    store.selectReport(item);
                                                }
                                            }}
                                        >
                                            <div className="d-flex align-items-center gap-2">
                                                <div className={`rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 ${
                                                    isActive
                                                        ? "bg-primary text-white"
                                                        : "bg-light text-secondary"
                                                }`}
                                                    style={{ width: "36px", height: "36px" }}
                                                >
                                                    <i className="bi bi-person"></i>
                                                </div>

                                                <div className="flex-grow-1 min-w-0">
                                                    <div className="fw-semibold small">
                                                        {item.attributes.student?.attributes?.fullName || "Unknown student"}
                                                    </div>

                                                    <div className="small text-muted">
                                                        {item.attributes?.academicYear || "Academic year not set"}
                                                    </div>
                                                </div>

                                                {isActive && (
                                                    <i className="bi bi-check-circle-fill text-primary"></i>
                                                )}
                                            </div>
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="text-center py-4">
                            <i className="bi bi-folder2-open fs-2 text-muted"></i>

                            <div className="fw-semibold mt-2">
                                No open reports available
                            </div>

                            <div className="small text-muted">
                                Reports you start working on will appear here.
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

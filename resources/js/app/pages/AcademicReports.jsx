
import { Link } from "react-router-dom";
import { routes } from "../routes/Routes";
import { ButtonCardList } from "../components/ButtonCardList";


export const AcademicReports = () => {
    const reportOptions = [
        {
            title: "Grade Entry",
            description: "Enter, update, and manage student grades by class, group, or individual student throughout the academic term.",
            icon: "bi-pencil-square",
            route: routes.gradeEntry,
            label: "Enter grades",
            color: "warning",
        },{
            title: "Create Progress Report",
            description: "Create and prepare academic progress reports to track student performance throughout the term.",
            icon: "bi-file-earmark-plus",
            route: routes.progressReport.absolute().workspace,
            label: "Create report",
            color: "primary",
        },{
            title: "Report Cards",
            description: "Access student report cards, academic results, and term performance summaries.",
            icon: "bi-mortarboard",
            route: routes.reportCardList,
            label: "Manage report cards",
            color: "info",
        },{
            title: "View Progress Reports",
            description: "Browse, search, and review existing student progress reports throughout the academic term.",
            icon: "bi-file-earmark-text",
            route: routes.progressReportList,
            label: "View reports",
            color: "success",
        },
    ];

    return (
        <main className="container-fluid px-3 px-md-4 px-xl-5">
            {/* Page heading */}
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4 mb-lg-5">
                <div>
                    <div className="d-flex align-items-center gap-2 text-primary small fw-semibold mb-2">
                        <i className="bi bi-journal-bookmark"></i>
                        ACADEMICS
                    </div>

                    <h1 className="h3 fw-bold mb-2">
                        Academic Reports
                    </h1>

                    <p className="text-body-secondary mb-0">
                        Create, review, and manage student academic reports
                        from one place.
                    </p>
                </div>

                <div className="d-flex align-items-center gap-2 rounded-3 border px-3 py-2 align-self-start align-self-md-center">
                    <i className="bi bi-shield-check text-success fs-5"></i>
                    <span className="small text-body-secondary">
                        Academic records
                    </span>
                </div>
            </div>

            {/* Navigation cards */}
            <ButtonCardList options={reportOptions} />

            {/* Helpful note */}
            <div className="mt-4 mt-lg-5 p-3 p-md-4 rounded-3 border bg-body-tertiary">
                <div className="d-flex align-items-start gap-3">
                    <i className="bi bi-info-circle text-primary fs-5"></i>
                    <div>
                        <h2 className="h6 fw-semibold mb-1">
                            Keep academic records organized
                        </h2>
                        <p className="small text-body-secondary mb-0">
                            Use the appropriate reporting section to prepare
                            reports, review student progress, and access
                            report cards for the relevant academic period.
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
};

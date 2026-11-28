import { Outlet, useParams } from "react-router-dom";
import { ProgressReportProvider } from "../providers/ProgressReportProvider";
import { ProgressReportStudendsSidebar } from "../components/ProgressReportStudendsSidebar";
import { PageNavigation } from "../components/PageNavigation";
import { routes } from "../routes/Routes";
import { useMemo } from "react";

export const ProgressReportLayout = () => {

    const params = useParams();

    const routesObjects = useMemo(() => ({
        base: routes.progressReport.base,
        attendanceBehaviour: routes.progressReport.absolute().attendanceBehaviour(params.reportId),
        academicResults: routes.progressReport.absolute().academicResults(params.reportId),
        performanceComments: routes.progressReport.absolute().performanceComments(params.reportId),
        approvalReview: routes.progressReport.absolute().approvalReview(params.reportId),
        finalReview: routes.progressReport.absolute().finalReview(params.reportId),
    }), [params.reportId, routes]);

    const firstPath = useMemo(() => {
        return routesObjects.attendanceBehaviour
    }, [routesObjects]);

    return (
        <div className="container-fluid bg-light min-vh-100 pb-5">
            <div className="container-fluid px-0">
                <div className="row g-4">
                    <ProgressReportProvider>

                        <div className="d-flex gap-2" style={{ minHeight: '50vh' }}>
                            <ProgressReportStudendsSidebar />
                            <div className="flex-fill">
                                <Outlet />
                            </div>
                        </div>
                        
                        <PageNavigation
                            routesObjects={routesObjects}
                            firstPath={firstPath}
                        />
                    </ProgressReportProvider>

                    <div className="d-flex flex-wrap justify-content-between gap-2 mt-3 px-1">
                        <span className="small text-secondary">
                            <i className="bi bi-info-circle me-1"></i>
                            Your entries remain available while moving between sections.
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

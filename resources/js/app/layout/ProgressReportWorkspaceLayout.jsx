import { Fragment, useMemo } from "react"
import { ReportSwitcher } from "../components/ReportSwitcher"
import { Outlet, useParams } from "react-router-dom"
import { HorizontalWizard } from "../components/HorizontalWizard"
import { routes } from "../routes/Routes"

export const ProgressReportWorkspaceLayout = () =>{

    const params = useParams();

    const sections = [
        {
            route: routes.studentCrud.information(params.studentId),
            title: "Student Information",
            description: "none",
            icon: "bi-person-vcard",
        }
    ];

    const routesObjects = useMemo(() => ({
        base: routes.progressReport.base,
        attendanceBehaviour: routes.progressReport.absolute().attendanceBehaviour(params.reportId),
        academicResults: routes.progressReport.absolute().academicResults(params.reportId),
        performanceComments: routes.progressReport.absolute().performanceComments(params.reportId),
        approvalReview: routes.progressReport.absolute().approvalReview(params.reportId),
        finalReview: routes.progressReport.absolute().finalReview(params.reportId),
    }), [params.reportId, routes]);

    return(
        <Fragment>
            <HorizontalWizard
                steps={sections}
                routesObjects={routesObjects}
            />
            <ReportSwitcher />
            <Outlet />
        </Fragment>
    )
}
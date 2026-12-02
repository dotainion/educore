import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { SignIn } from "./pages/SignIn";
import { Register } from "./pages/Register";
import { Recovery } from "./pages/Recovery";
import { Layout } from "./layout/Layout";
import { SignOut } from "./pages/SignOut";
import { routes } from "./routes/Routes";
import { Teachers } from "./pages/Teachers";
import { Teacher } from "./pages/Teacher";
import { Students } from "./pages/Students";
import { Classes } from "./pages/Classes";
import { AddClass } from "./pages/AddClass";
import { ReportCard } from "./pages/ReportCard";
import { ReportCardList } from "./pages/ReportCardList";
import { Timetable } from "./pages/Timetable";
import { Subjects } from "./pages/Subjects";
import { AddSubject } from "./pages/AddSubject";
import { TakeAttendance } from "./pages/TakeAttendance";
import { AttendanceHistory } from "./pages/AttendanceHistory";
import { ReportsAnalytics } from "./pages/ReportsAnalytics";
import { Dashboard } from "./pages/Dashboard";
import { NotFound } from "./pages/NotFound";
import { Notifications } from "./pages/Notifications";
import { ViewProgressReport } from "./pages/ViewProgressReport";
import { AuthProvider } from "./providers/AuthProvider";
import { AuthRouter } from "./routes/AuthRouter";
import { AcademicReports } from "./pages/AcademicReports";
import { ProgressReportList } from "./pages/ProgressReportList";
import { AcademicAttendance } from "./pages/AcademicAttendance";
import { StudentDetails } from "./pages/reports/StudentDetails";
import { AttendanceBehaviour } from "./pages/reports/AttendanceBehaviour";
import { AcademicResults } from "./pages/reports/AcademicResults";
import { PerformanceComments } from "./pages/reports/PerformanceComments";
import { Approval } from "./pages/reports/Approval";
import { ReportReview } from "./pages/reports/ReportReview";
import { ProgressReportLayout } from "./layout/ProgressReportLayout";
import { StudentInformation } from "./pages/studentCrud/StudentInformation";
import { ParentGuardian } from "./pages/studentCrud/ParentGuardian";
import { MedicalInformation } from "./pages/studentCrud/MedicalInformation";
import { StudentReview } from "./pages/studentCrud/StudentReview";
import { StudentCrudLayout } from "./layout/StudentCrudLayout";
import { StudentEmergencyContacts } from "./pages/studentCrud/StudentEmergencyContacts";
import { ToastProvider } from "./providers/ToastProvider";
import { StudentAddress } from "./pages/studentCrud/StudentAddress";
import { Student } from "./pages/Student";
import { StudentDocuments } from "./pages/studentCrud/StudentDocuments";
import { AdditionalInformation } from "./pages/teacherCrud/AdditionalInformation";
import { AssignClasses } from "./pages/teacherCrud/AssignClasses";
import { AssignSubjects } from "./pages/teacherCrud/AssignSubjects";
import { Employment } from "./pages/teacherCrud/Employment";
import { TeacherInformation } from "./pages/teacherCrud/TeacherInformation";
import { TeacherDocuments } from "./pages/teacherCrud/TeacherDocuments";
import { TeacherCrudLayout } from "./layout/TeacherCrudLayout";
import { Test } from "./tests/Test";
import { GradeEntry } from "./pages/GradeEntry";
import { ChooseTerm } from "./pages/reports/ChooseTerm";
import { StartReport } from "./pages/reports/StartReport";
import { ProgressReportWorkspace } from "./pages/reports/ProgressReportWorkspace";
import { ProgressReportWorkspaceLayout } from "./layout/ProgressReportWorkspaceLayout";
import { SettingsLayout } from "./layout/SettingsLayout";
import { Account } from "./pages/settings/Account";
import { Grading } from "./pages/settings/Grading";
import { Profile } from "./pages/settings/Profile";
import { Signature } from "./pages/settings/Signature";
import { Settings } from "./pages/settings/Settings";
import { Security } from "./pages/settings/Security";
import { Appearance } from "./pages/settings/Appearance";
import { Preference } from "./pages/settings/Preference";
import { UserRoles } from "./pages/accessControl/UserRoles";
import { Users } from "./pages/accessControl/Users";
import { AssignRole } from "./pages/accessControl/AssignRole";

export const App = () =>{
    return (
        <AuthProvider>
            <ToastProvider>
                <HashRouter>
                    <Routes>
                        <Route element={<AuthRouter><Layout /></AuthRouter>}>
                            <Route path={routes.progressReport.base} element={<ProgressReportLayout />}>
                                <Route path={routes.progressReport.workspace} element={<ProgressReportWorkspace />} />
                                <Route path={routes.progressReport.studentDetails} element={<StudentDetails />} />
                                <Route path={routes.progressReport.chooseTerm} element={<ChooseTerm />} />
                                <Route path={routes.progressReport.startReport} element={<StartReport />} />
                                <Route element={<ProgressReportWorkspaceLayout />}>
                                    <Route path={routes.progressReport.attendanceBehaviour()} element={<AttendanceBehaviour />} />
                                    <Route path={routes.progressReport.academicResults()} element={<AcademicResults />} />
                                    <Route path={routes.progressReport.performanceComments()} element={<PerformanceComments />} />
                                    <Route path={routes.progressReport.approvalReview()} element={<Approval />} />
                                    <Route path={routes.progressReport.finalReview()} element={<ReportReview />} />
                                </Route>
                                <Route path="*" element={<Navigate to={routes.progressReport.absolute().studentDetails} />} />
                            </Route>
                            <Route path={routes.gradeEntry} element={<GradeEntry />} />
                            <Route path={routes.viewProgressReport} element={<ViewProgressReport />} />
                            <Route path={routes.reportCard} element={<ReportCard />} />
                            <Route path={routes.reportCardList} element={<ReportCardList />} />
                            <Route path={routes.progressReportList} element={<ProgressReportList />} />
                            <Route path={routes.academicReports} element={<AcademicReports />} />
                            <Route path={routes.teachers} element={<Teachers />} />
                            <Route>
                                <Route path={routes.editTeacher.information()} element={<TeacherInformation />} />
                                <Route path={routes.editTeacher.assignClasses()} element={<AssignClasses />} />
                                <Route path={routes.editTeacher.assignSubjects()} element={<AssignSubjects />} />
                                <Route path={routes.editTeacher.employment()} element={<Employment />} />
                                <Route path={routes.editTeacher.documents()} element={<TeacherDocuments />} />
                                <Route path={routes.editTeacher.additionalInformation()} element={<AdditionalInformation />} />
                            </Route>
                            <Route path={routes.teacherCrud.base} element={<TeacherCrudLayout />}>
                                <Route path={routes.teacherCrud.information()} element={<TeacherInformation />} />
                                <Route path={routes.teacherCrud.assignClasses()} element={<AssignClasses />} />
                                <Route path={routes.teacherCrud.assignSubjects()} element={<AssignSubjects />} />
                                <Route path={routes.teacherCrud.employment()} element={<Employment />} />
                                <Route path={routes.teacherCrud.documents()} element={<TeacherDocuments />} />
                                <Route path={routes.teacherCrud.additionalInformation()} element={<AdditionalInformation />} />
                                <Route path="*" element={<Navigate to={routes.teacherCrud.absolute().information()} />} />
                            </Route>
                            <Route path={routes.viewTeacher()} element={<Teacher />} />
                            <Route path={routes.students} element={<Students />} />
                            <Route path={routes.viewStudent()} element={<Student />} />
                            <Route>
                                <Route path={routes.editStudent.information()} element={<StudentInformation />} />
                                <Route path={routes.editStudent.address()} element={<StudentAddress />} />
                                <Route path={routes.editStudent.guardian()} element={<ParentGuardian />} />
                                <Route path={routes.editStudent.contacts()} element={<StudentEmergencyContacts />} />
                                <Route path={routes.editStudent.medical()} element={<MedicalInformation />} />
                                <Route path={routes.editStudent.documents()} element={<StudentDocuments />} />
                            </Route>
                            <Route path={routes.studentCrud.base} element={<StudentCrudLayout />}>
                                <Route path={routes.studentCrud.information()} element={<StudentInformation />} />
                                <Route path={routes.studentCrud.address()} element={<StudentAddress />} />
                                <Route path={routes.studentCrud.guardian()} element={<ParentGuardian />} />
                                <Route path={routes.studentCrud.contacts()} element={<StudentEmergencyContacts />} />
                                <Route path={routes.studentCrud.medical()} element={<MedicalInformation />} />
                                <Route path={routes.studentCrud.review()} element={<StudentReview />} />
                                <Route path="*" element={<Navigate to={routes.studentCrud.absolute().information()} />} />
                            </Route>
                            <Route path={routes.classes} element={<Classes />} />
                            <Route path={routes.addClass} element={<AddClass />} />
                            <Route path={routes.timetable} element={<Timetable />} />
                            <Route path={routes.subjects} element={<Subjects />} />
                            <Route path={routes.addSubject} element={<AddSubject />} />
                            <Route path={routes.takeAttendance} element={<TakeAttendance />} />
                            <Route path={routes.attendanceHistory} element={<AttendanceHistory />} />
                            <Route path={routes.academicAttendance} element={<AcademicAttendance />} />
                            <Route path={routes.reportsAnalytics} element={<ReportsAnalytics />} />
                            <Route path={routes.dashboard} element={<Dashboard />} />
                            <Route path={routes.notifications} element={<Notifications />} />
                            <Route path={routes.settings.base} element={<SettingsLayout />}>
                                <Route path={routes.settings.navigation} element={<Settings />} />
                                <Route path={routes.settings.account} element={<Account />} />
                                <Route path={routes.settings.profile} element={<Profile />} />
                                <Route path={routes.settings.grading} element={<Grading />} />
                                <Route path={routes.settings.signature} element={<Signature />} />
                                <Route path={routes.settings.security} element={<Security />} />
                                <Route path={routes.settings.notification} element={<Notification />} />
                                <Route path={routes.settings.appearance} element={<Appearance />} />
                                <Route path={routes.settings.preference} element={<Preference />} />
                                <Route path={'*'} element={<Navigate to={routes.settings.absolute().navigation} />} />
                            </Route>
                            <Route path={routes.accessControl.base}>
                                <Route path={routes.accessControl.users} element={<Users />} />
                                <Route path={routes.accessControl.roles()} element={<UserRoles />} />
                                <Route path={routes.accessControl.assign()} element={<AssignRole />} />
                                <Route path={'*'} element={<Navigate to={routes.accessControl.absolute().users} />} />
                            </Route>
                            <Route path={'*'} element={<NotFound />} />
                        </Route>
                        <Route path={routes.signUp} element={<Register />} />
                        <Route path={routes.signIn} element={<SignIn />} />
                        <Route path={routes.recovery} element={<Recovery />} />
                        <Route path={routes.signOut} element={<SignOut />} />
                        <Route path={routes.default} element={<Navigate to={routes.signIn} />} />
                        <Route path={'*'} element={<Navigate to={routes.signIn} />} />
                        {/**This is for testing*/}
                        <Route path="/test" element={<Test />} />
                    </Routes>
                </HashRouter>
            </ToastProvider>
        </AuthProvider>
        
    )
}

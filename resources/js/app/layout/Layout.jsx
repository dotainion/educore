
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { NavNotification } from "../components/NavNotification";
import { routes } from "../routes/Routes";
import { NavProfile } from "../components/NavProfile";

export const Layout = () => {
    return (
        <div className="d-flex bg-light vh-100 overflow-hidden">
            {/* Desktop Sidebar */}
            <aside
                className="d-none d-lg-flex flex-column flex-shrink-0 col-lg-3 col-xl-2 bg-dark text-white vh-100"
                style={{width: '260px', maxWidth: '260px'}}
            >
                <SidebarContent />
            </aside>
            {/* Tablet and Mobile Sidebar */}
            <div
                className="offcanvas offcanvas-start bg-dark text-white d-lg-none"
                tabIndex="-1"
                id="layoutSidebarOffcanvas"
                aria-labelledby="layoutSidebarLabel"
            >
                <div className="offcanvas-body p-0">
                    <SidebarContent mobile />
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-grow-1 min-w-0 d-flex flex-column overflow-auto">

                {/* Top Navigation */}
                <header className="position-sticky top-0 bg-white border-bottom px-3 px-md-4 py-2">
                    <div className="d-flex justify-content-between align-items-center gap-2">
                        <div className="d-flex align-items-center gap-2">
                            <button
                                type="button"
                                className="btn btn-light border-0 d-lg-none p-2"
                                data-bs-toggle="offcanvas"
                                data-bs-target="#layoutSidebarOffcanvas"
                                aria-controls="layoutSidebarOffcanvas"
                                aria-label="Open navigation"
                            >
                                <i className="bi bi-list fs-5" />
                            </button>

                            <div>
                                <div className="fw-semibold" style={{ fontSize: "0.8rem" }}>
                                    School Management
                                </div>
                                <div className="text-muted lh-1" style={{ fontSize: "0.7rem" }}>
                                    Manage your school in one place
                                </div>
                            </div>
                        </div>

                        <div className="d-flex align-items-center gap-2 gap-sm-3">
                            <NavNotification />
                            <NavProfile />
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-grow-1 p-2 p-sm-3 p-md-4">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

const RenderMenu = ({ items, mobile = false }) => {
    
    const location = useLocation();
    const navigate = useNavigate();

    return (
        items.map(item => (
            <Link
                onClick={()=>navigate(item.route)}
                data-bs-dismiss={mobile ? 'offcanvas' : undefined}
                className={`nav-link px-2 py-1 d-flex align-items-center gap-2 w-100 ${
                    location.pathname === item.route ? 'active' : 'text-white'
                }`}
                key={item.route}
            >
                <i className={`bi ${item.icon} fs-6`} />
                <small>{item.title}</small>
            </Link>
        ))
    )
};

const SidebarContent = ({ mobile = false }) => {
    const menu = [
        { title: 'Dashboard', icon: 'bi-grid', route: routes.dashboard },
        { title: 'Academic Reports', icon: 'bi-journal-bookmark', route: routes.academicReports },
        { title: 'Students', icon: 'bi-people', route: routes.students },
        { title: 'Teachers', icon: 'bi-person-workspace', route: routes.teachers },
        { title: 'Classes', icon: 'bi-building', route: routes.classes },
        { title: 'Subjects', icon: 'bi-book', route: routes.subjects },
        { title: 'Timetable', icon: 'bi-calendar3', route: routes.timetable },
        { title: 'Academic Attendance', icon: 'bi-calendar2-check', route: routes.academicAttendance },
        { title: 'Reports & Analytics', icon: 'bi-bar-chart-line', route: routes.reportsAnalytics },
        { title: 'Notifications', icon: 'bi-exclamation-circle', route: routes.notifications },
        { title: 'Settings', icon: 'bi-gear', route: routes.settings.absolute().navigation },
    ];

    const optionMenu = [
        { title: 'Sign Out', icon: 'bi-box-arrow-right', route: routes.signOut },
    ];

    return (
        <div className="d-flex flex-column h-100 p-3">
            <div className="d-flex align-items-center justify-content-between mb-3">
                <Link
                    to={routes.dashboard}
                    data-bs-dismiss={mobile ? "offcanvas" : undefined}
                    className="d-flex align-items-center gap-2 text-white text-decoration-none px-2 flex-shrink-0"
                >
                    <i className="bi bi-mortarboard-fill fs-3 text-info" />
                    <span className="fs-5 fw-bold">EduCore</span>
                </Link>
                <button
                    type="button"
                    className="btn-close btn-close-white ms-auto"
                    data-bs-dismiss="offcanvas"
                    aria-label="Close"
                />
            </div>

            <div className="border-top border-secondary mb-3" />
            
            <nav className="nav nav-pills gap-1 nav-scroll overflow-y-auto flex-grow-1">
                <RenderMenu items={menu} mobile={mobile} />
            </nav>
            <div className="mt-3 border-top border-secondary pt-3 flex-shrink-0">
                <nav className="nav nav-pills flex-column gap-1">
                    <RenderMenu items={optionMenu} mobile={mobile} />
                </nav>
            </div>
        </div>
    )
}

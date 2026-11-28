import { Link } from "react-router-dom";
import { useAuth } from "../providers/AuthProvider"
import { routes } from "../routes/Routes";

export const NavProfile = () =>{
    const { user } = useAuth();
    return(
        <div className="dropdown">
            <button
                className="btn border-0 p-0 d-flex align-items-center gap-2"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
            >
                <div
                    className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-semibold flex-shrink-0 text-uppercase"
                    style={{ width: "32px", height: "32px" }}
                >
                    {user.attributes.fullName[0]}
                </div>

                <div className="d-none d-md-block text-start">
                    <div className="fw-semibold text-dark" style={{ fontSize: "0.8rem" }}>
                        {user.attributes.fullName}
                    </div>
                    <div className="text-muted lh-1 text-uppercase" style={{ fontSize: "0.7rem" }}>
                        school admin
                    </div>
                </div>
            </button>

            <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0 mt-2">
                <li>
                    <div className="px-3 py-2">
                        <div className="fw-semibold">{user.attributes.fullName}</div>
                        <small className="text-muted text-uppercase">School Admin</small>
                    </div>
                </li>

                <li><hr className="dropdown-divider" /></li>

                <li>
                    <button className="dropdown-item d-flex align-items-center gap-2">
                        <i className="bi bi-person"></i>
                        My Profile
                    </button>
                </li>

                <li>
                    <button className="dropdown-item d-flex align-items-center gap-2">
                        <i className="bi bi-gear"></i>
                        Account Settings
                    </button>
                </li>

                <li><hr className="dropdown-divider" /></li>

                <li>
                    <Link to={routes.signOut} className="dropdown-item text-danger d-flex align-items-center gap-2">
                        <i className="bi bi-box-arrow-right"></i>
                        Logout
                    </Link>
                </li>
            </ul>
        </div>
    )
}
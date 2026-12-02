
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../../service/Api';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { routes } from '../../routes/Routes';

const roleIcons = {
    'Super Administrator': 'bi-shield-fill-check',
    Administrator: 'bi-shield-lock',
    Teacher: 'bi-mortarboard',
    Registrar: 'bi-people',
    Accountant: 'bi-calculator',
    Principal: 'bi-building'
};

export const UserRoles = () => {
    const [user, setUser] = useState(null);
    const [roles, setRoles] = useState([]);
    const [assignedRoles, setAssignedRoles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const params = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        setLoading(true);
        setError('');

        Promise.all([
            api.get('/user/find', { params: { userId: params.userId } }),
            api.get('/role/list')
        ])
            .then(([userResponse, roleResponse]) => {
                const userData = userResponse.data.user;
                const roleData = roleResponse.data.roles;

                setUser(userData);
                setRoles(roleData);

                setAssignedRoles(
                    userData.attributes.roles.map(
                        (role) => role.attributes.name
                    )
                );
            })
            .catch((error) => {
                setError(
                    error.response?.data?.message ||
                    'Unable to load role information.'
                );
            })
            .finally(() => setLoading(false));
    }, [params.userId]);

    const handleRoleClick = (role) => {
        navigate(
            `/access-control/assignments/${userId}/roles/${role.id}`
        );
    };

    if (loading) {
        return (
            <div className="d-flex align-items-center justify-content-center py-5">
                <div className="spinner-border spinner-border-sm text-primary" />
                <span className="text-secondary small ms-2">
                    Loading roles...
                </span>
            </div>
        );
    }

    if (error || !user) {
        return (
            <div className="alert alert-danger mb-0">
                {error || 'Unable to load user information.'}
            </div>
        );
    }

    return (
        <div className="container-fluid px-0">

            {/* Page heading */}
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                <div>
                    <h5 className="fw-semibold mb-1">Role assignments</h5>
                    <p className="text-secondary small mb-0">
                        View and manage the roles assigned to this user.
                    </p>
                </div>

                <span className="badge bg-primary-subtle text-dark border px-3 py-2 fw-medium">
                    {assignedRoles.length} of {roles.length} assigned
                </span>
            </div>

            {/* User information */}
            <div className="bg-primary-subtle border rounded-3 px-3 py-2 mb-4">
                <div className="d-flex align-items-center gap-3">
                    <div className="bg-white rounded-3 p-2 text-secondary">
                        <i className="bi bi-person fs-5" />
                    </div>

                    <div className="flex-grow-1">
                        <div className="fw-semibold">
                            {user.attributes.fullName}
                        </div>
                        <div className="text-secondary small">
                            {user.attributes.email}
                        </div>
                    </div>
                </div>
            </div>

            {/* Roles heading */}
            <div className="d-flex align-items-center justify-content-between mb-3">
                <div>
                    <h6 className="fw-semibold mb-1">Available roles</h6>
                    <p className="text-secondary small mb-0">
                        Select a role to view its permissions and assignment details.
                    </p>
                </div>
            </div>

            {/* Role list */}
            {roles.length === 0 ? (
                <div className="border rounded-3 text-center p-5">
                    <i className="bi bi-shield-lock fs-3 text-secondary" />
                    <div className="fw-semibold mt-2">No roles available</div>
                    <p className="text-secondary small mb-0">
                        There are no roles configured in the system.
                    </p>
                </div>
            ) : (
                <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-3 g-3">
                    {roles.map((role) => {
                        const roleName = role.attributes.name;
                        const isAssigned = assignedRoles.includes(roleName);
                        const permissionCount = role.attributes.permissions.length;

                        return (
                            <div className="col" key={role.id}>
                                <Link
                                    to={routes.accessControl.absolute().assign(params.userId, role.id)}
                                    className={`card w-100 h-100 text-start text-decoration-none ${
                                        isAssigned
                                            ? 'border-primary border-opacity-25'
                                            : 'border'
                                    }`}
                                >
                                    <div className="card-body p-3">
                                        <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                                            <div className={`rounded-2 p-2 ${
                                                isAssigned
                                                    ? 'bg-primary bg-opacity-10 text-primary'
                                                    : 'bg-light text-secondary'
                                            }`}>
                                                <i className={`bi ${
                                                    roleIcons[roleName] ||
                                                    'bi-shield'
                                                } fs-5`} />
                                            </div>

                                            <span className={`badge ${
                                                isAssigned
                                                    ? 'bg-success-subtle text-success'
                                                    : 'bg-light text-secondary border'
                                            }`}>
                                                {isAssigned
                                                    ? 'Assigned'
                                                    : 'Not assigned'}
                                            </span>
                                        </div>

                                        <div className="fw-semibold text-dark mb-1">
                                            {roleName}
                                        </div>

                                        <div className="d-flex align-items-center justify-content-between">
                                            <span className="text-secondary small">
                                                <i className="bi bi-key me-1" />
                                                {permissionCount} {
                                                    permissionCount === 1
                                                        ? 'permission'
                                                        : 'permissions'
                                                }
                                            </span>
                                            <i className="bi bi-arrow-up-right small text-secondary" />
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

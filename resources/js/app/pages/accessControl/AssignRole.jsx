
import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../../service/Api';

const formatLabel = (value) => value
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase());

const groupPermissions = (permissions) => permissions.reduce((groups, permission) => {
    const [module, ...actions] = permission.split('.');
    if (!groups[module]) groups[module] = [];
    groups[module].push(actions.join('.'));
    return groups;
}, {});

const roleIcons = {
    'Super Administrator': 'bi-shield-fill-check',
    Administrator: 'bi-shield-lock',
    Teacher: 'bi-mortarboard',
    Registrar: 'bi-people',
    Accountant: 'bi-calculator',
    Principal: 'bi-building'
};

export const AssignRole = () => {
    const { userId, roleId } = useParams();

    const [user, setUser] = useState(null);
    const [role, setRole] = useState(null);
    const [assigned, setAssigned] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const permissionsByModule = useMemo(() => {
        const permissions = role?.attributes?.permissions;
        return groupPermissions(permissions || []);
    }, [role]);

    const assignment = () => {
        if (saving) return;
        setSaving(true);
        setError('');

        api.post(assigned ? '/role/unassign' : '/role/assign', {
            userId,
            role: role.attributes.name
        }).then(() => {
            setAssigned(!assigned);
        }).catch((error) => {
            setError(error.response?.data?.message || 'Unable to update role assignment.');
        }).finally(() => setSaving(false));
    };

    useEffect(() => {
        if(!userId || !roleId) return;
        setError('');

        Promise.all([
            api.get('/user/find', { params: { userId } }),
            api.get('/role/find', { params: { id: roleId } })
        ]).then(([userResponse, roleResponse]) => {
            setUser(userResponse.data.user);
            setRole(roleResponse.data.role);
            setAssigned(userResponse.data.user.attributes.roles.some((item) => {
                return item.attributes.name === roleResponse.data.role.attributes.name;
            }));
        }).catch((error) => {
            setError(error.response?.data?.message || 'Unable to load role information.');
        }).finally(() => setLoading(false));
    }, [userId, roleId]);

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center py-5">
                <div className="spinner-border spinner-border-sm text-primary" />
                <span className="small text-secondary ms-2">
                    Loading role...
                </span>
            </div>
        );
    }

    if (!user || !role) {
        return (
            <div className="alert alert-danger">
                {error || 'The requested role could not be found.'}
            </div>
        );
    }

    return (
        <div className="container-fluid px-0 pb-4">
            <div className="bg-primary-subtle rounded-4 shadow-sm p-3 mb-4">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
                    <div>
                        <div className="d-flex align-items-center gap-2 mb-1">
                            <i className={`bi ${
                                roleIcons[role.attributes.name] || 'bi-shield'
                            } text-primary fs-5`} />
                            <h5 className="fw-semibold mb-0">
                                {role.attributes.name}
                            </h5>
                        </div>

                        <div className="text-secondary small">
                            {(role?.attributes.permissions || []).length} permissions across{' '}
                            {Object.keys(permissionsByModule).length} modules
                        </div>
                    </div>

                    <span className={`badge px-3 py-2 ${
                        assigned
                            ? 'bg-success-subtle text-success'
                            : 'bg-light text-secondary border'
                    }`}>
                        {assigned ? 'Assigned' : 'Not assigned'}
                    </span>
                </div>

                {/* User assignment */}
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                    <div className="d-flex align-items-center gap-3">
                        <div className="bg-light rounded-3 p-2 text-secondary">
                            <i className="bi bi-person fs-5" />
                        </div>
                        <div>
                            <div className="fw-semibold">{user.attributes.fullName}</div>
                            <div className="text-secondary small">{user.attributes.email}</div>
                        </div>
                    </div>

                    <label className="d-flex align-items-center gap-3 pointer">
                        <div className="d-none d-sm-block text-end">
                            <div className={`fw-semibold small ${
                                assigned ? 'text-success' : 'text-secondary'
                            }`}>
                                {assigned ? 'Role assigned' : 'Role not assigned'}
                            </div>

                            <div className="text-secondary small">
                                <small>
                                    {assigned
                                        ? 'User has this role'
                                        : 'User does not have this role'}
                                </small>
                            </div>
                        </div>

                        {saving ? (
                            <div className="small text-secondary me-3">
                                <span className="spinner-border spinner-border-sm me-2" />
                            </div>
                        ) : (
                            <div className="form-check form-switch fs-4 mb-0">
                                <input
                                    className={`form-check-input pointer ${
                                        assigned ? 'bg-success border-success' : ''
                                    }`}
                                    type="checkbox"
                                    role="switch"
                                    checked={assigned}
                                    disabled={saving}
                                    onChange={assignment}
                                />
                            </div>
                        )}
                    </label>
                </div>
            </div>

            {error && (
                <div className="alert alert-danger py-2 small mb-3">
                    {error}
                </div>
            )}

            {/* Permissions heading */}
            <div className="mb-4">
                <h6 className="fw-semibold mb-1">
                    Permissions available
                </h6>

                <p className="text-secondary small mb-0">
                    The actions this role is allowed to perform.
                </p>
            </div>

            {/* Permissions grouped by module */}
            {(role?.attributes.permissions || []).length === 0 ? (
                <div className="text-secondary small py-2">
                    No permissions configured for this role.
                </div>
            ) : (
                <ul className="list-group rounded-0">
                    {Object.entries(permissionsByModule).map(
                        ([module, actions]) => (
                            <div className="list-group-item border-start-0 border-end-0 bg-transparent" key={module}>
                                <div className="d-flex align-items-center gap-3">
                                    <div className="fw-bold small border-end pe-3">{formatLabel(module)}</div>
                                    <div className="d-flex flex-wrap gap-3">
                                        {actions.map((action) => (
                                            <div className="d-flex align-items-center gap-2 small" key={`${module}.${action}`}>
                                                <i className="bi bi-check-circle-fill text-success" />
                                                <span className="text-secondary">{formatLabel(action)}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )
                    )}
                </ul>
            )}
        </div>
    );
};


import { useState } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';

export const Security = () => {
    const [twoFactor, setTwoFactor] = useState(false);
    const [loginAlerts, setLoginAlerts] = useState(true);
    const [showPassword, setShowPassword] = useState(false);

    const [sessions, setSessions] = useState([
        {
            id: 1,
            device: 'Windows PC',
            browser: 'Chrome',
            location: 'Current session',
            lastActive: 'Active now',
            current: true,
            icon: 'bi-laptop',
        },
        {
            id: 2,
            device: 'Android device',
            browser: 'Chrome Mobile',
            location: 'Previous session',
            lastActive: 'Yesterday',
            current: false,
            icon: 'bi-phone',
        },
    ]);

    const [passwords, setPasswords] = useState({
        current: '',
        new: '',
        confirm: '',
    });

    const updatePassword = (key, value) => {
        setPasswords(prev => ({ ...prev, [key]: value }));
    };

    const passwordFields = [
        { key: 'current', label: 'Current password', placeholder: 'Enter current password' },
        { key: 'new', label: 'New password', placeholder: 'Enter new password' },
        { key: 'confirm', label: 'Confirm new password', placeholder: 'Re-enter new password' },
    ];

    const endSession = (id) => {
        setSessions(prev => prev.filter(session => session.id !== id));
    };

    return (
        <div className="container-fluid px-0">

            {/* Heading */}
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
                <div>
                    <div className="d-flex align-items-center gap-2 mb-1">
                        <i className="bi bi-shield-lock text-primary fs-5"></i>
                        <h4 className="fw-semibold mb-0">Security</h4>
                    </div>
                    <p className="text-secondary mb-0">
                        Protect your account and manage your security settings.
                    </p>
                </div>

                <span className="badge rounded-pill bg-success-subtle text-success px-3 py-2">
                    <i className="bi bi-shield-check me-1"></i>
                    Account protection
                </span>
            </div>

            {/* Security overview */}
            <div className="border rounded-3 p-3 p-md-4 mb-4">
                <div className="row align-items-center g-3">
                    <div className="col-auto">
                        <div className="rounded-circle bg-success-subtle text-success d-flex align-items-center justify-content-center"
                            style={{ width: 52, height: 52 }}>
                            <i className="bi bi-shield-check fs-3"></i>
                        </div>
                    </div>

                    <div className="col">
                        <h6 className="fw-semibold mb-1">Keep your account secure</h6>
                        <p className="small text-secondary mb-0">
                            Review your password, authentication methods and active sessions regularly.
                        </p>
                    </div>
                </div>

                <hr />

                <div className="row g-3">
                    <div className="col-12 col-sm-4">
                        <div className="small text-secondary mb-1">Two-factor authentication</div>
                        <div className="fw-semibold small">
                            {twoFactor ? (
                                <span className="text-success">
                                    <i className="bi bi-check-circle-fill me-1"></i> Enabled
                                </span>
                            ) : (
                                <span className="text-secondary">
                                    <i className="bi bi-dash-circle me-1"></i> Not enabled
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="col-12 col-sm-4">
                        <div className="small text-secondary mb-1">Active sessions</div>
                        <div className="fw-semibold small">{sessions.length} devices</div>
                    </div>

                    <div className="col-12 col-sm-4">
                        <div className="small text-secondary mb-1">Login alerts</div>
                        <div className="fw-semibold small">
                            {loginAlerts ? 'Enabled' : 'Disabled'}
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4">

                <div className="col-12 col-xl-7">

                    {/* Password */}
                    <section className="mb-4">
                        <div className="mb-3">
                            <h6 className="fw-semibold mb-1">Change password</h6>
                            <p className="small text-secondary mb-0">
                                Use a strong, unique password to protect your account.
                            </p>
                        </div>

                        <div className="border rounded-3 p-3">
                            {passwordFields.map((field, index) => (
                                <div className={index !== passwordFields.length - 1 ? 'mb-3' : ''} key={field.key}>
                                    <label className="form-label small fw-semibold">
                                        {field.label}
                                    </label>

                                    <div className="input-group">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            className="form-control"
                                            placeholder={field.placeholder}
                                            value={passwords[field.key]}
                                            onChange={e => updatePassword(field.key, e.target.value)}
                                            autoComplete={
                                                field.key === 'current'
                                                    ? 'current-password'
                                                    : 'new-password'
                                            }
                                        />

                                        {index === 2 && (
                                            <button
                                                type="button"
                                                className="btn btn-outline-secondary"
                                                onClick={() => setShowPassword(prev => !prev)}
                                                aria-label={showPassword ? 'Hide passwords' : 'Show passwords'}
                                            >
                                                <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}

                            <div className="small text-secondary mb-3">
                                <i className="bi bi-info-circle me-1"></i>
                                Choose a password that is difficult to guess and has not been used elsewhere.
                            </div>

                            <button type="button" className="btn btn-primary btn-sm px-3">
                                Update password
                            </button>
                        </div>
                    </section>

                    {/* Two-factor authentication */}
                    <section className="mb-4">
                        <div className="mb-3">
                            <h6 className="fw-semibold mb-1">Two-factor authentication</h6>
                            <p className="small text-secondary mb-0">
                                Add another layer of protection when signing in.
                            </p>
                        </div>

                        <div className="border rounded-3 p-3">
                            <div className="d-flex align-items-center gap-3">
                                <div className="rounded-3 bg-light text-secondary d-flex align-items-center justify-content-center flex-shrink-0"
                                    style={{ width: 42, height: 42 }}>
                                    <i className="bi bi-phone fs-5"></i>
                                </div>

                                <div className="flex-grow-1">
                                    <div className="fw-semibold small">Authenticator verification</div>
                                    <div className="small text-secondary">
                                        Require a verification code when signing in.
                                    </div>
                                </div>

                                <div className="form-check form-switch mb-0">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        role="switch"
                                        checked={twoFactor}
                                        onChange={e => setTwoFactor(e.target.checked)}
                                        aria-label="Two-factor authentication"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Login alerts */}
                    <section>
                        <div className="mb-3">
                            <h6 className="fw-semibold mb-1">Login alerts</h6>
                            <p className="small text-secondary mb-0">
                                Stay informed about activity on your account.
                            </p>
                        </div>

                        <div className="border rounded-3 p-3">
                            <div className="d-flex align-items-center gap-3">
                                <div className="rounded-3 bg-light text-secondary d-flex align-items-center justify-content-center flex-shrink-0"
                                    style={{ width: 42, height: 42 }}>
                                    <i className="bi bi-bell fs-5"></i>
                                </div>

                                <div className="flex-grow-1">
                                    <div className="fw-semibold small">New sign-in notifications</div>
                                    <div className="small text-secondary">
                                        Receive an alert when your account is accessed from a new device.
                                    </div>
                                </div>

                                <div className="form-check form-switch mb-0">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        role="switch"
                                        checked={loginAlerts}
                                        onChange={e => setLoginAlerts(e.target.checked)}
                                        aria-label="New sign-in notifications"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Sessions */}
                <div className="col-12 col-xl-5">
                    <section>
                        <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                            <div>
                                <h6 className="fw-semibold mb-1">Active sessions</h6>
                                <p className="small text-secondary mb-0">
                                    Devices currently signed into your account.
                                </p>
                            </div>
                            <span className="badge bg-light text-secondary border">
                                {sessions.length}
                            </span>
                        </div>

                        <div className="border rounded-3 overflow-hidden">
                            {sessions.length ? sessions.map((session, index) => (
                                <div
                                    key={session.id}
                                    className={`p-3 ${index !== sessions.length - 1 ? 'border-bottom' : ''}`}
                                >
                                    <div className="d-flex align-items-start gap-3">
                                        <div className="rounded-3 bg-light text-secondary d-flex align-items-center justify-content-center flex-shrink-0"
                                            style={{ width: 42, height: 42 }}>
                                            <i className={`bi ${session.icon} fs-5`}></i>
                                        </div>

                                        <div className="flex-grow-1 min-w-0">
                                            <div className="d-flex flex-wrap align-items-center gap-2">
                                                <span className="fw-semibold small">{session.device}</span>
                                                {session.current && (
                                                    <span className="badge bg-success-subtle text-success">
                                                        Current
                                                    </span>
                                                )}
                                            </div>

                                            <div className="small text-secondary mt-1">
                                                {session.browser}
                                            </div>

                                            <div className="small text-secondary mt-1">
                                                <i className="bi bi-clock me-1"></i>
                                                {session.lastActive}
                                            </div>

                                            {!session.current && (
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-link text-danger text-decoration-none px-0 mt-2"
                                                    onClick={() => endSession(session.id)}
                                                >
                                                    Sign out device
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <div className="text-center py-4">
                                    <i className="bi bi-laptop fs-3 text-secondary"></i>
                                    <p className="small text-secondary mb-0 mt-2">
                                        No other active sessions.
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="rounded-3 bg-light p-3 mt-3">
                            <div className="d-flex align-items-center gap-2 mb-2">
                                <i className="bi bi-exclamation-triangle text-primary"></i>
                                <span className="fw-semibold small">Recognise a device?</span>
                            </div>
                            <p className="small text-secondary mb-0">
                                If you see an unfamiliar device, sign it out and change your password immediately.
                            </p>
                        </div>
                    </section>
                </div>

            </div>
        </div>
    );
};

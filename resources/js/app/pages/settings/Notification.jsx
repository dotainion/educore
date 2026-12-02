
import { useState } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';

export const Notification = () => {
    const [channels, setChannels] = useState({
        inApp: true,
        email: true,
        push: false,
    });

    const [preferences, setPreferences] = useState({
        announcements: true,
        studentUpdates: true,
        academicReports: true,
        attendance: true,
        staffUpdates: false,
        systemUpdates: true,
        securityAlerts: true,
    });

    const [digest, setDigest] = useState('daily');

    const categories = [
        {
            title: 'School announcements',
            description: 'Important notices, events and general school updates.',
            key: 'announcements',
            icon: 'bi-megaphone',
        },
        {
            title: 'Student updates',
            description: 'Changes to student records and student-related activity.',
            key: 'studentUpdates',
            icon: 'bi-people',
        },
        {
            title: 'Academic reports',
            description: 'Progress reports, grades, submissions and review activity.',
            key: 'academicReports',
            icon: 'bi-journal-text',
        },
        {
            title: 'Attendance',
            description: 'Attendance records, absences and attendance-related alerts.',
            key: 'attendance',
            icon: 'bi-calendar-check',
        },
        {
            title: 'Staff updates',
            description: 'Staff activity, assignments and internal updates.',
            key: 'staffUpdates',
            icon: 'bi-person-badge',
        },
        {
            title: 'System updates',
            description: 'Application updates, maintenance and service announcements.',
            key: 'systemUpdates',
            icon: 'bi-gear',
        },
        {
            title: 'Security alerts',
            description: 'Important account and security-related notifications.',
            key: 'securityAlerts',
            icon: 'bi-shield-lock',
        },
    ];

    const updateChannel = (key) => {
        setChannels(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const updatePreference = (key) => {
        setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const allDisabled = !Object.values(channels).some(Boolean);

    const setAllChannels = (enabled) => {
        setChannels({
            inApp: enabled,
            email: enabled,
            push: enabled,
        });
    };

    const Toggle = ({ checked, onChange, label }) => (
        <div className="form-check form-switch mb-0">
            <input
                className="form-check-input"
                type="checkbox"
                role="switch"
                checked={checked}
                onChange={onChange}
                aria-label={label}
            />
        </div>
    );

    return (
        <div className="container-fluid px-0">

            {/* Heading */}
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
                <div>
                    <div className="d-flex align-items-center gap-2 mb-1">
                        <i className="bi bi-bell text-primary fs-5"></i>
                        <h4 className="fw-semibold mb-0">Notifications</h4>
                    </div>
                    <p className="text-secondary mb-0">
                        Manage how and when you receive updates from your school workspace.
                    </p>
                </div>

                <span className={`badge rounded-pill px-3 py-2 fw-medium ${
                    allDisabled ? 'bg-secondary-subtle text-secondary' : 'bg-success-subtle text-success'
                }`}>
                    <i className={`bi ${allDisabled ? 'bi-bell-slash' : 'bi-bell-fill'} me-1`}></i>
                    {allDisabled ? 'Notifications off' : 'Notifications enabled'}
                </span>
            </div>

            <div className="row g-4">

                <div className="col-12 col-xl-8">

                    {/* Delivery channels */}
                    <section className="mb-4">
                        <div className="mb-3">
                            <h6 className="fw-semibold mb-1">Delivery channels</h6>
                            <p className="small text-secondary mb-0">
                                Choose where you want to receive notifications.
                            </p>
                        </div>

                        <div className="border rounded-3 overflow-hidden">
                            {[
                                {
                                    key: 'inApp',
                                    title: 'In-app notifications',
                                    description: 'Receive updates directly inside EduCore.',
                                    icon: 'bi-app-indicator',
                                },
                                {
                                    key: 'email',
                                    title: 'Email notifications',
                                    description: 'Receive important updates in your email inbox.',
                                    icon: 'bi-envelope',
                                },
                                {
                                    key: 'push',
                                    title: 'Push notifications',
                                    description: 'Receive notifications through your browser or device.',
                                    icon: 'bi-phone',
                                },
                            ].map((item, index) => (
                                <div
                                    key={item.key}
                                    className={`d-flex align-items-center gap-3 px-3 py-3 ${
                                        index !== 2 ? 'border-bottom' : ''
                                    }`}
                                >
                                    <div className="rounded-3 bg-light text-secondary d-flex align-items-center justify-content-center flex-shrink-0"
                                        style={{ width: 42, height: 42 }}>
                                        <i className={`bi ${item.icon} fs-5`}></i>
                                    </div>

                                    <div className="flex-grow-1">
                                        <div className="fw-semibold small">{item.title}</div>
                                        <div className="small text-secondary">{item.description}</div>
                                    </div>

                                    <Toggle
                                        checked={channels[item.key]}
                                        onChange={() => updateChannel(item.key)}
                                        label={item.title}
                                    />
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Notification categories */}
                    <section>
                        <div className="d-flex flex-wrap align-items-end justify-content-between gap-2 mb-3">
                            <div>
                                <h6 className="fw-semibold mb-1">Notification preferences</h6>
                                <p className="small text-secondary mb-0">
                                    Select the activities you want to be notified about.
                                </p>
                            </div>

                            <button
                                type="button"
                                className="btn btn-sm btn-link text-decoration-none px-0"
                                onClick={() => setPreferences(
                                    Object.fromEntries(
                                        Object.keys(preferences).map(key => [key, true])
                                    )
                                )}
                            >
                                Enable all
                            </button>
                        </div>

                        <div className="border rounded-3 overflow-hidden">
                            {categories.map((item, index) => (
                                <div
                                    key={item.key}
                                    className={`d-flex align-items-center gap-3 px-3 py-3 ${
                                        index !== categories.length - 1 ? 'border-bottom' : ''
                                    }`}
                                >
                                    <div className="rounded-3 bg-light text-secondary d-flex align-items-center justify-content-center flex-shrink-0"
                                        style={{ width: 40, height: 40 }}>
                                        <i className={`bi ${item.icon} fs-5`}></i>
                                    </div>

                                    <div className="flex-grow-1">
                                        <div className="fw-semibold small">{item.title}</div>
                                        <div className="small text-secondary">{item.description}</div>
                                    </div>

                                    <Toggle
                                        checked={preferences[item.key]}
                                        onChange={() => updatePreference(item.key)}
                                        label={item.title}
                                    />
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Additional preferences */}
                <div className="col-12 col-xl-4">

                    <div className="border rounded-3 p-3 mb-4">
                        <div className="d-flex align-items-center gap-2 mb-3">
                            <i className="bi bi-sliders text-primary"></i>
                            <h6 className="fw-semibold mb-0">General preferences</h6>
                        </div>

                        <label className="form-label small fw-semibold">
                            Email notification frequency
                        </label>

                        <select
                            className="form-select form-select-sm"
                            value={digest}
                            onChange={e => setDigest(e.target.value)}
                        >
                            <option value="immediate">Immediately</option>
                            <option value="daily">Daily summary</option>
                            <option value="weekly">Weekly summary</option>
                        </select>

                        <p className="small text-secondary mt-2 mb-0">
                            Choose how frequently you receive email notification summaries.
                        </p>
                    </div>

                    <div className="rounded-3 bg-light p-3">
                        <div className="d-flex align-items-center gap-2 mb-2">
                            <i className="bi bi-shield-check text-primary fs-5"></i>
                            <span className="fw-semibold small">Important notifications</span>
                        </div>

                        <p className="small text-secondary mb-0">
                            Critical security and account-related alerts may still be delivered
                            to protect your account, regardless of your general notification preferences.
                        </p>
                    </div>

                    <div className="d-flex justify-content-between align-items-center mt-4">
                        <span className="small text-secondary">Notification controls</span>
                        <button
                            type="button"
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() => setAllChannels(!allDisabled)}
                        >
                            {allDisabled ? 'Enable all channels' : 'Disable all channels'}
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

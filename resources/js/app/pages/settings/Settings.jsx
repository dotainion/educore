import { Link } from 'react-router-dom';
import { routes } from '../../routes/Routes';

export const Settings = () => {

    const settingsGroups = [
        {
            title: 'Personal',
            description: 'Manage your account and personal information.',
            items: [
                {
                    label: 'My Account',
                    description: 'Manage your account information and account details.',
                    icon: 'bi-person-vcard',
                    path: routes.settings.absolute().account,
                },{
                    label: 'My Profile',
                    description: 'Personal details, contact information and profile information.',
                    icon: 'bi-person',
                    path: routes.settings.absolute().profile,
                },{
                    label: 'My Signature',
                    description: 'Manage your official signature for school documents.',
                    icon: 'bi-pen',
                    path: routes.settings.absolute().signature,
                },{
                    label: 'Security',
                    description: 'Manage your password, authentication and account protection.',
                    icon: 'bi-shield-lock',
                    path: routes.settings.absolute().security,
                },{
                    label: 'Notifications',
                    description: 'Manage alerts and notification preferences.',
                    icon: 'bi-bell',
                    path: routes.settings.absolute().notification,
                },
            ],
        },{
            title: 'Application',
            description: 'Customize how you interact with the application.',
            items: [
                {
                    label: 'Appearance',
                    description: 'Manage your theme and display preferences.',
                    icon: 'bi-palette',
                    path: routes.settings.absolute().appearance,
                },{
                    label: 'Preferences',
                    description: 'Customize your application experience and defaults.',
                    icon: 'bi-sliders',
                    path: routes.settings.absolute().preference,
                },
            ],
        },{
            title: 'Academic Configuration',
            description: 'Manage academic settings and grading configurations.',
            items: [
                {
                    label: 'Grading',
                    description: 'Configure grading scales, grade boundaries and assessment settings.',
                    icon: 'bi-clipboard2-check',
                    path: routes.settings.absolute().grading,
                },
            ],
        },{
            title: 'Access Management',
            description: 'Manage application roles and permissions.',
            items: [
                {
                    label: 'Manage Role',
                    description: 'Assign, review and manage user roles.',
                    icon: 'bi-people',
                    path: routes.accessControl.absolute().users,
                },
            ],
        },
    ];

    return (
        <div className="container-fluid px-0">

            {/* Page heading */}
            <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-4">
                <div>
                    <div className="d-flex align-items-center gap-2 text-secondary small mb-2">
                        <i className="bi bi-house-door" />
                        <span>/</span>
                        <span>Settings</span>
                    </div>

                    <h4 className="fw-semibold mb-1">Settings</h4>

                    <p className="text-secondary mb-0">
                        Manage your account, preferences and application settings.
                    </p>
                </div>

                <span className="badge bg-light text-secondary border fw-normal px-3 py-2">
                    <i className="bi bi-gear me-2" />
                    Account settings
                </span>
            </div>

            {/* Featured account section */}
            <Link
                to="/settings/profile"
                className="card border-0 bg-light text-decoration-none text-dark mb-4"
            >
                <div className="card-body p-3 p-md-4">
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">

                        <div className="d-flex align-items-center gap-3">
                            <div className="rounded-3 bg-white border d-flex align-items-center justify-content-center"
                                style={{ width: 52, height: 52 }}>
                                <i className="bi bi-person-circle fs-3 text-secondary" />
                            </div>

                            <div>
                                <h6 className="fw-semibold mb-1">
                                    Account Settings
                                </h6>
                                <p className="text-secondary small mb-0">
                                    Manage your personal account information and security.
                                </p>
                            </div>
                        </div>

                        <div className="d-flex align-items-center gap-3">
                            <div className="d-none d-md-flex flex-wrap gap-2">
                                <span className="badge bg-white text-secondary border fw-normal">
                                    Profile
                                </span>
                                <span className="badge bg-white text-secondary border fw-normal">
                                    Security
                                </span>
                                <span className="badge bg-white text-secondary border fw-normal">
                                    Preferences
                                </span>
                            </div>

                            <i className="bi bi-arrow-up-right fs-5 text-secondary" />
                        </div>

                    </div>
                </div>
            </Link>

            {/* Settings groups */}
            <div className="d-flex flex-column gap-4">

                {settingsGroups.map((group, index) => (
                    <section key={group.title}>

                        <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-3">
                            <div>
                                <h6 className="fw-semibold mb-1">
                                    {group.title}
                                </h6>
                                <p className="text-secondary small mb-0">
                                    {group.description}
                                </p>
                            </div>

                            <span className="text-secondary small">
                                {group.items.length} options
                            </span>
                        </div>

                        <div className="row g-3">
                            {group.items.map((item) => (
                                <div className="col-12 col-md-6 col-xl-4" key={item.label}>
                                    <Link
                                        to={item.path}
                                        className="card h-100 border text-decoration-none text-dark settings-option"
                                    >
                                        <div className="card-body p-3 p-lg-4">

                                            <div className="d-flex justify-content-between align-items-start mb-3">
                                                <div className="rounded-3 bg-light border-0 d-flex align-items-center justify-content-center"
                                                    style={{ width: 42, height: 42 }}>
                                                    <i className={`bi ${item.icon} fs-5 text-secondary`} />
                                                </div>

                                                <i className="bi bi-arrow-up-right text-secondary" />
                                            </div>

                                            <h6 className="fw-semibold mb-2">
                                                {item.label}
                                            </h6>

                                            <p className="text-secondary small mb-0">
                                                {item.description}
                                            </p>

                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>

                    </section>
                ))}

            </div>

            {/* Footer information */}
            <div className="border-top mt-4 pt-3">
                <div className="d-flex align-items-center gap-2 text-secondary small">
                    <i className="bi bi-info-circle" />
                    <span>
                        Available settings depend on your account permissions.
                    </span>
                </div>
            </div>

        </div>
    );
};

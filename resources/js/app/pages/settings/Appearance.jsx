import { useState } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';

export const Appearance = () => {
    const [theme, setTheme] = useState('light');
    const [accent, setAccent] = useState('blue');
    const [density, setDensity] = useState('comfortable');

    const themes = [
        { id: 'light', label: 'Light', icon: 'bi-sun', description: 'Clean and bright' },
        { id: 'dark', label: 'Dark', icon: 'bi-moon-stars', description: 'Easy on the eyes' },
        { id: 'system', label: 'System', icon: 'bi-display', description: 'Follow device settings' },
    ];

    const accents = [
        { id: 'blue', label: 'Blue', color: 'bg-primary' },
        { id: 'indigo', label: 'Indigo', color: 'bg-indigo' },
        { id: 'purple', label: 'Purple', color: 'bg-purple' },
        { id: 'teal', label: 'Teal', color: 'bg-info' },
        { id: 'green', label: 'Green', color: 'bg-success' },
        { id: 'orange', label: 'Orange', color: 'bg-warning' },
    ];

    const previewDark = theme === 'dark';
    const previewBg = previewDark ? 'bg-dark text-white' : 'bg-white text-dark';
    const previewMuted = previewDark ? 'text-white-50' : 'text-secondary';
    const accentButton = {
        blue: 'btn-primary',
        indigo: 'btn-primary',
        purple: 'btn-primary',
        teal: 'btn-info',
        green: 'btn-success',
        orange: 'btn-warning',
    }[accent];

    return (
        <div className="container-fluid px-0">

            {/* Page heading */}
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
                <div>
                    <div className="d-flex align-items-center gap-2 mb-1">
                        <i className="bi bi-palette2 text-primary fs-5"></i>
                        <h4 className="fw-semibold mb-0">Appearance</h4>
                    </div>
                    <p className="text-secondary mb-0">
                        Personalise how your workspace looks and feels.
                    </p>
                </div>
            </div>

            <div className="row g-4">

                {/* Settings */}
                <div className="col-12 col-xl-7">

                    {/* Theme */}
                    <section className="mb-4">
                        <div className="mb-3">
                            <h6 className="fw-semibold mb-1">Interface theme</h6>
                            <p className="text-secondary small mb-0">
                                Choose how the application appears on your device.
                            </p>
                        </div>

                        <div className="row g-3">
                            {themes.map(item => (
                                <div className="col-12 col-md-4" key={item.id}>
                                    <button
                                        type="button"
                                        onClick={() => setTheme(item.id)}
                                        aria-pressed={theme === item.id}
                                        className={`btn text-start w-100 h-100 p-3 rounded-3 ${
                                            theme === item.id
                                                ? 'border-primary border-2 bg-primary bg-opacity-10'
                                                : 'border bg-white'
                                        }`}
                                    >
                                        <div className="d-flex align-items-center justify-content-between mb-3">
                                            <i className={`bi ${item.icon} fs-4 ${
                                                theme === item.id ? 'text-primary' : 'text-secondary'
                                            }`}></i>

                                            {theme === item.id && (
                                                <i className="bi bi-check-circle-fill text-primary"></i>
                                            )}
                                        </div>

                                        <div className="fw-semibold text-dark">{item.label}</div>
                                        <div className="small text-secondary mt-1">
                                            {item.description}
                                        </div>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </section>

                    <hr className="my-4" />

                    {/* Accent colour */}
                    <section className="mb-4">
                        <div className="mb-3">
                            <h6 className="fw-semibold mb-1">Accent colour</h6>
                            <p className="text-secondary small mb-0">
                                Select the colour used for highlights and interactive elements.
                            </p>
                        </div>

                        <div className="d-flex flex-wrap align-items-center gap-3">
                            {accents.map(item => (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setAccent(item.id)}
                                    aria-label={`${item.label} accent colour`}
                                    aria-pressed={accent === item.id}
                                    title={item.label}
                                    className={`btn rounded-circle p-1 ${
                                        accent === item.id
                                            ? 'border border-2 border-dark'
                                            : 'border-0'
                                    }`}
                                >
                                    <span className={`d-block rounded-circle ${item.color}`}
                                        style={{ width: 27, height: 27 }}
                                    ></span>
                                </button>
                            ))}

                            <span className="small text-secondary ms-1">
                                {accents.find(item => item.id === accent)?.label}
                            </span>
                        </div>
                    </section>

                    <hr className="my-4" />

                    {/* Density */}
                    <section>
                        <div className="mb-3">
                            <h6 className="fw-semibold mb-1">Interface density</h6>
                            <p className="text-secondary small mb-0">
                                Control the spacing and amount of content displayed.
                            </p>
                        </div>

                        <div className="row g-3">
                            <div className="col-12 col-md-6">
                                <button
                                    type="button"
                                    onClick={() => setDensity('comfortable')}
                                    aria-pressed={density === 'comfortable'}
                                    className={`btn w-100 text-start p-3 rounded-3 ${
                                        density === 'comfortable'
                                            ? 'border-primary border-2 bg-primary bg-opacity-10'
                                            : 'border bg-white'
                                    }`}
                                >
                                    <div className="d-flex align-items-center justify-content-between mb-2">
                                        <span className="fw-semibold text-dark">Comfortable</span>
                                        {density === 'comfortable' && (
                                            <i className="bi bi-check-circle-fill text-primary"></i>
                                        )}
                                    </div>
                                    <div className="d-flex gap-1 mb-2">
                                        <div className="bg-secondary-subtle rounded-1 flex-fill" style={{ height: 8 }}></div>
                                        <div className="bg-secondary-subtle rounded-1 flex-fill" style={{ height: 8 }}></div>
                                        <div className="bg-secondary-subtle rounded-1 flex-fill" style={{ height: 8 }}></div>
                                    </div>
                                    <small className="text-secondary">
                                        More breathing room
                                    </small>
                                </button>
                            </div>

                            <div className="col-12 col-md-6">
                                <button
                                    type="button"
                                    onClick={() => setDensity('compact')}
                                    aria-pressed={density === 'compact'}
                                    className={`btn w-100 text-start p-3 rounded-3 ${
                                        density === 'compact'
                                            ? 'border-primary border-2 bg-primary bg-opacity-10'
                                            : 'border bg-white'
                                    }`}
                                >
                                    <div className="d-flex align-items-center justify-content-between mb-2">
                                        <span className="fw-semibold text-dark">Compact</span>
                                        {density === 'compact' && (
                                            <i className="bi bi-check-circle-fill text-primary"></i>
                                        )}
                                    </div>
                                    <div className="d-flex gap-1 mb-2">
                                        <div className="bg-secondary-subtle rounded-1 flex-fill" style={{ height: 5 }}></div>
                                        <div className="bg-secondary-subtle rounded-1 flex-fill" style={{ height: 5 }}></div>
                                        <div className="bg-secondary-subtle rounded-1 flex-fill" style={{ height: 5 }}></div>
                                        <div className="bg-secondary-subtle rounded-1 flex-fill" style={{ height: 5 }}></div>
                                    </div>
                                    <small className="text-secondary">
                                        More content on screen
                                    </small>
                                </button>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Preview */}
                <div className="col-12 col-xl-5">
                    <div className="border rounded-3 overflow-hidden sticky-top" style={{ top: '1.5rem' }}>
                        <div className="d-flex align-items-center justify-content-between px-3 py-3 border-bottom">
                            <div>
                                <h6 className="fw-semibold mb-0">Live preview</h6>
                                <small className="text-secondary">Your selected appearance</small>
                            </div>
                            <span className="badge text-bg-light border fw-normal">Preview</span>
                        </div>

                        <div className={`p-3 ${previewDark ? 'bg-secondary' : 'bg-body-tertiary'}`}>
                            <div className={`border rounded-3 overflow-hidden shadow-sm ${previewBg}`}>
                                <div className={`d-flex align-items-center justify-content-between px-3 py-3 border-bottom ${
                                    previewDark ? 'border-secondary' : ''
                                }`}>
                                    <div className="d-flex align-items-center gap-2">
                                        <div className={`rounded-2 ${accentButton} d-flex align-items-center justify-content-center`}
                                            style={{ width: 30, height: 30 }}>
                                            <i className="bi bi-mortarboard-fill text-white"></i>
                                        </div>
                                        <span className="fw-semibold small">EduCore</span>
                                    </div>
                                    <i className={`bi bi-bell ${previewMuted}`}></i>
                                </div>

                                <div className="p-3">
                                    <div className={`small mb-1 ${previewMuted}`}>Dashboard</div>
                                    <h6 className="fw-semibold mb-3">Welcome back</h6>

                                    <div className={`border rounded-3 p-3 mb-3 ${
                                        previewDark ? 'border-secondary' : ''
                                    }`}>
                                        <div className={`small ${previewMuted}`}>Academic year</div>
                                        <div className="fw-semibold mt-1">2026 – 2027</div>
                                        <div className={`small mt-2 ${previewMuted}`}>
                                            Current academic session
                                        </div>
                                    </div>

                                    <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                                        <span className="small fw-semibold">Recent activity</span>
                                        <span className={`small ${previewMuted}`}>View all</span>
                                    </div>

                                    <div className={`d-flex align-items-center gap-2 border rounded-3 p-2 mb-2 ${
                                        previewDark ? 'border-secondary' : ''
                                    }`}>
                                        <i className={`bi bi-file-earmark-text ${previewMuted}`}></i>
                                        <span className="small flex-grow-1">Progress reports</span>
                                        <span className={`badge ${accentButton}`}>12</span>
                                    </div>

                                    <button type="button" className={`btn btn-sm ${accentButton} w-100 mt-2`}>
                                        Example action
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="px-3 py-3 border-top">
                            <div className="d-flex flex-wrap gap-2">
                                <span className="badge bg-light text-secondary border fw-normal">
                                    {themes.find(item => item.id === theme)?.label} theme
                                </span>
                                <span className="badge bg-light text-secondary border fw-normal">
                                    {density} layout
                                </span>
                                <span className="badge bg-light text-secondary border fw-normal">
                                    {accent} accent
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};
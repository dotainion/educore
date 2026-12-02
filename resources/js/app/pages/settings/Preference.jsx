
import { useState } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';

export const Preference = () => {
    const [preferences, setPreferences] = useState({
        language: 'en',
        dateFormat: 'DD/MM/YYYY',
        timeFormat: '12',
        startPage: 'dashboard',
        weekStart: 'monday',
        confirmActions: true,
        rememberFilters: true,
        keyboardShortcuts: true,
    });

    const update = (key, value) => {
        setPreferences(prev => ({ ...prev, [key]: value }));
    };

    const PreferenceSelect = ({ label, description, value, options, onChange }) => (
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 py-3 border-bottom">
            <div className="flex-grow-1">
                <div className="fw-semibold small">{label}</div>
                <div className="small text-secondary">{description}</div>
            </div>
            <div className="flex-shrink-0" style={{ width: '190px', maxWidth: '100%' }}>
                <select
                    className="form-select form-select-sm"
                    value={value}
                    onChange={onChange}
                    aria-label={label}
                >
                    {options.map(option => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );

    const PreferenceToggle = ({ label, description, checked, onChange }) => (
        <div className="d-flex align-items-center justify-content-between gap-3 py-3 border-bottom">
            <div className="flex-grow-1">
                <div className="fw-semibold small">{label}</div>
                <div className="small text-secondary">{description}</div>
            </div>
            <div className="form-check form-switch mb-0 flex-shrink-0">
                <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    checked={checked}
                    onChange={onChange}
                    aria-label={label}
                />
            </div>
        </div>
    );

    return (
        <div className="container-fluid px-0">

            {/* Header */}
            <div className="d-flex align-items-center gap-2 mb-1">
                <i className="bi bi-sliders2 text-primary fs-5"></i>
                <h4 className="fw-semibold mb-0">Preferences</h4>
            </div>

            <p className="text-secondary mb-4">
                Configure your default application behaviour and working preferences.
            </p>

            <div className="row g-4">

                <div className="col-12 col-xl-8">

                    {/* Regional settings */}
                    <section className="mb-4">
                        <div className="mb-2">
                            <h6 className="fw-semibold mb-1">Regional settings</h6>
                            <p className="small text-secondary mb-0">
                                Set how dates, times and language are displayed.
                            </p>
                        </div>

                        <div className="border rounded-3 px-3">
                            <PreferenceSelect
                                label="Language"
                                description="Choose your preferred display language."
                                value={preferences.language}
                                options={[
                                    { value: 'en', label: 'English' },
                                    { value: 'es', label: 'Spanish' },
                                    { value: 'fr', label: 'French' },
                                ]}
                                onChange={e => update('language', e.target.value)}
                            />

                            <PreferenceSelect
                                label="Date format"
                                description="Choose how dates appear throughout the application."
                                value={preferences.dateFormat}
                                options={[
                                    { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
                                    { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
                                    { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' },
                                ]}
                                onChange={e => update('dateFormat', e.target.value)}
                            />

                            <PreferenceSelect
                                label="Time format"
                                description="Choose between 12-hour and 24-hour time."
                                value={preferences.timeFormat}
                                options={[
                                    { value: '12', label: '12-hour (9:30 AM)' },
                                    { value: '24', label: '24-hour (09:30)' },
                                ]}
                                onChange={e => update('timeFormat', e.target.value)}
                            />

                            <PreferenceSelect
                                label="First day of the week"
                                description="Set the starting day for calendar views."
                                value={preferences.weekStart}
                                options={[
                                    { value: 'monday', label: 'Monday' },
                                    { value: 'sunday', label: 'Sunday' },
                                ]}
                                onChange={e => update('weekStart', e.target.value)}
                            />
                        </div>
                    </section>

                    {/* Workspace */}
                    <section className="mb-4">
                        <div className="mb-2">
                            <h6 className="fw-semibold mb-1">Workspace</h6>
                            <p className="small text-secondary mb-0">
                                Personalise how you enter and work within EduCore.
                            </p>
                        </div>

                        <div className="border rounded-3 px-3">
                            <PreferenceSelect
                                label="Default landing page"
                                description="Choose which page opens after signing in."
                                value={preferences.startPage}
                                options={[
                                    { value: 'dashboard', label: 'Dashboard' },
                                    { value: 'students', label: 'Students' },
                                    { value: 'academic-reporting', label: 'Academic reporting' },
                                    { value: 'attendance', label: 'Attendance' },
                                ]}
                                onChange={e => update('startPage', e.target.value)}
                            />

                            <PreferenceToggle
                                label="Remember my filters"
                                description="Keep your last-used search and filter selections."
                                checked={preferences.rememberFilters}
                                onChange={e => update('rememberFilters', e.target.checked)}
                            />

                            <PreferenceToggle
                                label="Confirm important actions"
                                description="Ask for confirmation before performing important actions."
                                checked={preferences.confirmActions}
                                onChange={e => update('confirmActions', e.target.checked)}
                            />

                            <PreferenceToggle
                                label="Keyboard shortcuts"
                                description="Enable supported keyboard shortcuts throughout the application."
                                checked={preferences.keyboardShortcuts}
                                onChange={e => update('keyboardShortcuts', e.target.checked)}
                            />
                        </div>
                    </section>
                </div>

                {/* Preview / information */}
                <div className="col-12 col-xl-4">
                    <div className="border rounded-3 p-3 mb-3">
                        <div className="d-flex align-items-center gap-2 mb-3">
                            <i className="bi bi-eye text-primary"></i>
                            <h6 className="fw-semibold mb-0">Regional preview</h6>
                        </div>

                        <div className="bg-light rounded-3 p-3">
                            <div className="small text-secondary mb-1">Example date</div>
                            <div className="fw-semibold mb-3">
                                {preferences.dateFormat === 'DD/MM/YYYY'
                                    ? '29/11/2026'
                                    : preferences.dateFormat === 'MM/DD/YYYY'
                                        ? '11/29/2026'
                                        : '2026-11-29'}
                            </div>

                            <div className="small text-secondary mb-1">Example time</div>
                            <div className="fw-semibold">
                                {preferences.timeFormat === '12' ? '9:30 AM' : '09:30'}
                            </div>
                        </div>

                        <p className="small text-secondary mt-3 mb-0">
                            This preview demonstrates your selected date and time formats.
                        </p>
                    </div>

                    <div className="rounded-3 bg-light p-3">
                        <div className="d-flex align-items-center gap-2 mb-2">
                            <i className="bi bi-info-circle text-primary"></i>
                            <span className="fw-semibold small">About preferences</span>
                        </div>
                        <p className="small text-secondary mb-0">
                            These settings affect your personal application experience.
                            They do not change school-wide configurations or other users' preferences.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

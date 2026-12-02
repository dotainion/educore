
import { useState } from 'react';
import { api } from '../../service/Api';
import { useAuth } from '../../providers/AuthProvider';

export const Profile = () => {
    const { user, setUser } = useAuth();

    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [modal, setModal] = useState(null);
    const [record, setRecord] = useState({});
    const [message, setMessage] = useState({ type: '', text: '' });

    const [personal, setPersonal] = useState({
        firstName: user?.attributes?.firstName || '',
        lastName: user?.attributes?.lastName || '',
        email: user?.attributes?.email || '',
        gender: user?.attributes?.gender || '',
        dob: user?.attributes?.dob?.substring(0, 10) || '',
    });

    const [address, setAddress] = useState({
        street: '',
        street2: '',
        city: '',
        state: '',
        zip: '',
        country: '',
        type: 'residential',
        sameAsMailing: false,
    });

    const [contact, setContact] = useState({
        name: '',
        title: '',
        email: '',
        phone: '',
        company: '',
        type: 'emergency',
        relationship: '',
        note: '',
        primary: false,
        vip: false,
    });

    if (!user) return null;

    const showMessage = (type, text) => {
        setMessage({ type, text });
    };

    const savePersonal = async () => {
        setSaving(true);
        setMessage({ type: '', text: '' });

        try {
            const response = await api.patch('/user/update', {
                userId: user.id,
                ...personal,
            });

            setUser(response.data.user ?? {
                ...user,
                attributes: {
                    ...user.attributes,
                    ...personal,
                    fullName: `${personal.firstName} ${personal.lastName}`.trim(),
                },
            });

            setEditing(false);
            showMessage('success', 'Personal information updated successfully.');
        } catch (error) {
            showMessage('danger', error.response?.data?.message || 'Unable to update personal information.');
        } finally {
            setSaving(false);
        }
    };

    const openAddress = (item = null) => {
        setAddress(item ? {
            street: item.attributes.street || '',
            street2: item.attributes.street2 || '',
            city: item.attributes.city || '',
            state: item.attributes.state || '',
            zip: item.attributes.zip || '',
            country: item.attributes.country || '',
            type: item.attributes.type || 'residential',
            sameAsMailing: item.attributes.sameAsMailing || false,
        } : {
            street: '',
            street2: '',
            city: '',
            state: '',
            zip: '',
            country: '',
            type: 'residential',
            sameAsMailing: false,
        });

        setRecord(item);
        setModal('address');
    };

    const saveAddress = async (event) => {
        event.preventDefault();
        setSaving(true);
        setMessage({ type: '', text: '' });

        try {
            if (record?.id) {
                await api.patch('/user/address/update', {
                    addressId: record.id,
                    userId: user.id,
                    ...address,
                });
            } else {
                await api.post('/user/address/create', {
                    userId: user.id,
                    ...address,
                });
            }

            const response = await api.get('/user/find', {
                params: { userId: user.id },
            });

            setUser(response.data.user ?? response.data);
            setModal(null);
            showMessage('success', 'Address saved successfully.');
        } catch (error) {
            showMessage('danger', error.response?.data?.message || 'Unable to save address.');
        } finally {
            setSaving(false);
        }
    };

    const deleteAddress = async (item) => {
        if (!window.confirm('Are you sure you want to delete this address?')) return;

        setSaving(true);

        try {
            await api.delete('/user/address/delete', {
                params: { addressId: item.id },
            });

            const response = await api.get('/user/find', {
                params: { userId: user.id },
            });

            setUser(response.data.user ?? response.data);
            showMessage('success', 'Address deleted successfully.');
        } catch (error) {
            showMessage('danger', error.response?.data?.message || 'Unable to delete address.');
        } finally {
            setSaving(false);
        }
    };

    const openContact = (item = null) => {
        setContact(item ? {
            name: item.attributes.name || '',
            title: item.attributes.title || '',
            email: item.attributes.email || '',
            phone: item.attributes.phone || '',
            company: item.attributes.company || '',
            type: item.attributes.type || 'emergency',
            relationship: item.attributes.relationship || '',
            note: item.attributes.note || '',
            primary: item.attributes.primary || false,
            vip: item.attributes.vip || false,
        } : {
            name: '',
            title: '',
            email: '',
            phone: '',
            company: '',
            type: 'emergency',
            relationship: '',
            note: '',
            primary: false,
            vip: false,
        });

        setRecord(item);
        setModal('contact');
    };

    const saveContact = async (event) => {
        event.preventDefault();
        setSaving(true);
        setMessage({ type: '', text: '' });

        try {
            if (record?.id) {
                await api.patch('/contact/update', {
                    contactId: record.id,
                    userId: user.id,
                    ...contact,
                });
            } else {
                await api.post('/contact/create', {
                    userId: user.id,
                    ...contact,
                });
            }

            const response = await api.get('/user/find', {
                params: { userId: user.id },
            });

            setUser(response.data.user ?? response.data);
            setModal(null);
            showMessage('success', 'Contact saved successfully.');
        } catch (error) {
            showMessage('danger', error.response?.data?.message || 'Unable to save contact.');
        } finally {
            setSaving(false);
        }
    };

    const deleteContact = async (item) => {
        if (!window.confirm('Are you sure you want to delete this contact?')) return;

        setSaving(true);

        try {
            await api.delete('/contact/delete', {
                params: { contactId: item.id },
            });

            const response = await api.get('/user/find', {
                params: { userId: user.id },
            });

            setUser(response.data.user ?? response.data);
            showMessage('success', 'Contact deleted successfully.');
        } catch (error) {
            showMessage('danger', error.response?.data?.message || 'Unable to delete contact.');
        } finally {
            setSaving(false);
        }
    };

    const refreshPersonal = () => {
        setPersonal({
            firstName: user.attributes.firstName || '',
            lastName: user.attributes.lastName || '',
            email: user.attributes.email || '',
            gender: user.attributes.gender || '',
            dob: user.attributes.dob?.substring(0, 10) || '',
        });

        setEditing(false);
    };

    const addresses = user.attributes.addresses || [];
    const contacts = user.attributes.contacts || [];
    const roles = user.attributes.roles || [];
    const subjects = user.attributes.subjects || [];
    const classes = user.attributes.classes || [];

    return (
        <div className="container-fluid py-4">
            <div className="row justify-content-center">
                <div className="col-12 col-xxl-10">

                    {/* Profile heading */}
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
                        <div>
                            <h4 className="fw-semibold mb-1">My Profile</h4>
                            <p className="text-secondary mb-0">
                                Manage your personal information and profile details.
                            </p>
                        </div>

                        <span className={`badge rounded-pill px-3 py-2 ${
                            user.attributes.status === 'active'
                                ? 'text-bg-success'
                                : 'text-bg-secondary'
                        }`}>
                            {user.attributes.status || 'Unknown'}
                        </span>
                    </div>

                    {message.text && (
                        <div className={`alert alert-${message.type} alert-dismissible fade show`} role="alert">
                            {message.text}
                            <button
                                type="button"
                                className="btn-close"
                                onClick={() => setMessage({ type: '', text: '' })}
                                aria-label="Close"
                            />
                        </div>
                    )}

                    {/* Profile identity */}
                    <div className="card border-0 shadow-sm mb-4">
                        <div className="card-body p-4">
                            <div className="d-flex align-items-center gap-3">
                                <div
                                    className="rounded-circle bg-primary bg-opacity-10 text-primary d-flex align-items-center justify-content-center fw-semibold"
                                    style={{ width: 64, height: 64, fontSize: '1.35rem' }}
                                >
                                    {user.attributes.firstName?.charAt(0)}
                                    {user.attributes.lastName?.charAt(0)}
                                </div>

                                <div className="flex-grow-1 min-width-0">
                                    <h5 className="fw-semibold mb-1">
                                        {user.attributes.fullName}
                                    </h5>
                                    <div className="text-secondary small">
                                        {user.attributes.email}
                                    </div>
                                    <div className="d-flex flex-wrap gap-2 mt-2">
                                        {roles.map((item) => (
                                            <span key={item.id} className="badge bg-light text-secondary border">
                                                {item.attributes.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Personal information */}
                    <div className="card border-0 shadow-sm mb-4">
                        <div className="card-header bg-white border-bottom-0 px-4 pt-4 pb-0">
                            <div className="d-flex justify-content-between align-items-center gap-3">
                                <div>
                                    <h6 className="fw-semibold mb-1">Personal information</h6>
                                    <p className="text-secondary small mb-0">
                                        Your basic account information.
                                    </p>
                                </div>

                                {!editing && (
                                    <button
                                        type="button"
                                        className="btn btn-sm btn-outline-secondary"
                                        onClick={() => setEditing(true)}
                                    >
                                        <i className="bi bi-pencil me-1" /> Edit
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="card-body p-4">
                            {editing ? (
                                <form onSubmit={(event) => {
                                    event.preventDefault();
                                    savePersonal();
                                }}>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label className="form-label small fw-medium">First name</label>
                                            <input
                                                className="form-control"
                                                value={personal.firstName}
                                                onChange={(event) => setPersonal({
                                                    ...personal,
                                                    firstName: event.target.value,
                                                })}
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label small fw-medium">Last name</label>
                                            <input
                                                className="form-control"
                                                value={personal.lastName}
                                                onChange={(event) => setPersonal({
                                                    ...personal,
                                                    lastName: event.target.value,
                                                })}
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label small fw-medium">Email address</label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                value={personal.email}
                                                onChange={(event) => setPersonal({
                                                    ...personal,
                                                    email: event.target.value,
                                                })}
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label small fw-medium">Gender</label>
                                            <select
                                                className="form-select"
                                                value={personal.gender}
                                                onChange={(event) => setPersonal({
                                                    ...personal,
                                                    gender: event.target.value,
                                                })}
                                            >
                                                <option value="">Select gender</option>
                                                <option value="male">Male</option>
                                                <option value="female">Female</option>
                                            </select>
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label small fw-medium">Date of birth</label>
                                            <input
                                                type="date"
                                                className="form-control"
                                                value={personal.dob}
                                                onChange={(event) => setPersonal({
                                                    ...personal,
                                                    dob: event.target.value,
                                                })}
                                            />
                                        </div>
                                    </div>

                                    <div className="d-flex justify-content-end gap-2 mt-4">
                                        <button
                                            type="button"
                                            className="btn btn-light"
                                            onClick={refreshPersonal}
                                            disabled={saving}
                                        >
                                            Cancel
                                        </button>
                                        <button type="submit" className="btn btn-primary" disabled={saving}>
                                            {saving ? 'Saving...' : 'Save changes'}
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <div className="row g-4">
                                    <div className="col-md-6">
                                        <div className="small text-secondary mb-1">First name</div>
                                        <div className="fw-medium">{user.attributes.firstName || '—'}</div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="small text-secondary mb-1">Last name</div>
                                        <div className="fw-medium">{user.attributes.lastName || '—'}</div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="small text-secondary mb-1">Email address</div>
                                        <div className="fw-medium">{user.attributes.email || '—'}</div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="small text-secondary mb-1">Gender</div>
                                        <div className="fw-medium text-capitalize">{user.attributes.gender || '—'}</div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="small text-secondary mb-1">Date of birth</div>
                                        <div className="fw-medium">
                                            {user.attributes.dob
                                                ? new Date(user.attributes.dob).toLocaleDateString()
                                                : '—'}
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="small text-secondary mb-1">Account created</div>
                                        <div className="fw-medium">
                                            {user.attributes.createdAt
                                                ? new Date(user.attributes.createdAt).toLocaleDateString()
                                                : '—'}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Addresses */}
                    <div className="card border-0 shadow-sm mb-4">
                        <div className="card-header bg-white border-bottom-0 px-4 pt-4 pb-0">
                            <div className="d-flex justify-content-between align-items-center gap-3">
                                <div>
                                    <h6 className="fw-semibold mb-1">Addresses</h6>
                                    <p className="text-secondary small mb-0">
                                        Manage your residential and mailing addresses.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    className="btn btn-sm btn-outline-secondary d-flex gap-2 text-nowrap"
                                    onClick={() => openAddress()}
                                >
                                    <i className="bi bi-plus-lg" />
                                    <span className='d-none d-md-block'>Add address</span>
                                </button>
                            </div>
                        </div>

                        <div className="card-body p-4">
                            {addresses.length ? (
                                <div className="row g-3">
                                    {addresses.map((item) => (
                                        <div className="col-md-6" key={item.id}>
                                            <div className="border rounded-3 p-3 h-100">
                                                <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                                                    <div className="d-flex flex-wrap gap-2">
                                                        <span className="badge bg-light text-secondary border text-capitalize">
                                                            {item.attributes.type || 'Address'}
                                                        </span>
                                                        {item.attributes.sameAsMailing && (
                                                            <span className="badge bg-primary bg-opacity-10 text-primary">
                                                                Mailing address
                                                            </span>
                                                        )}
                                                    </div>

                                                    <div className="dropdown">
                                                        <button
                                                            className="btn btn-sm btn-light"
                                                            type="button"
                                                            data-bs-toggle="dropdown"
                                                            aria-expanded="false"
                                                        >
                                                            <i className="bi bi-three-dots" />
                                                        </button>
                                                        <ul className="dropdown-menu dropdown-menu-end">
                                                            <li>
                                                                <button
                                                                    className="dropdown-item"
                                                                    onClick={() => openAddress(item)}
                                                                >
                                                                    <i className="bi bi-pencil me-2" /> Edit
                                                                </button>
                                                            </li>
                                                            <li>
                                                                <button
                                                                    className="dropdown-item text-danger"
                                                                    onClick={() => deleteAddress(item)}
                                                                >
                                                                    <i className="bi bi-trash me-2" /> Delete
                                                                </button>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>

                                                <div className="fw-medium">{item.attributes.street}</div>
                                                {item.attributes.street2 && (
                                                    <div className="text-secondary small">{item.attributes.street2}</div>
                                                )}
                                                <div className="text-secondary small">
                                                    {[item.attributes.city, item.attributes.state, item.attributes.zip]
                                                        .filter(Boolean).join(', ')}
                                                </div>
                                                <div className="text-secondary small">
                                                    {item.attributes.country}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-4">
                                    <i className="bi bi-geo-alt text-secondary fs-3" />
                                    <p className="text-secondary small mt-2 mb-0">No addresses have been added.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Contacts */}
                    <div className="card border-0 shadow-sm mb-4">
                        <div className="card-header bg-white border-bottom-0 px-4 pt-4 pb-0">
                            <div className="d-flex justify-content-between align-items-center gap-3">
                                <div>
                                    <h6 className="fw-semibold mb-1">Contacts</h6>
                                    <p className="text-secondary small mb-0">
                                        Manage your contact information.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    className="btn btn-sm btn-outline-secondary d-flex gap-2 text-nowrap"
                                    onClick={() => openContact()}
                                >
                                    <i className="bi bi-plus-lg" />
                                    <span className='d-none d-md-block'>Add contact</span>
                                </button>
                            </div>
                        </div>

                        <div className="card-body p-4">
                            {contacts.length ? (
                                <div className="row g-3">
                                    {contacts.map((item) => (
                                        <div className="col-md-6" key={item.id}>
                                            <div className="border rounded-3 p-3 h-100">
                                                <div className="d-flex justify-content-between align-items-start gap-2">
                                                    <div>
                                                        <div className="fw-semibold">{item.attributes.name}</div>
                                                        <div className="small text-secondary">
                                                            {[item.attributes.title, item.attributes.relationship]
                                                                .filter(Boolean).join(' · ')}
                                                        </div>
                                                    </div>

                                                    <div className="dropdown">
                                                        <button
                                                            className="btn btn-sm btn-light"
                                                            type="button"
                                                            data-bs-toggle="dropdown"
                                                            aria-expanded="false"
                                                        >
                                                            <i className="bi bi-three-dots" />
                                                        </button>
                                                        <ul className="dropdown-menu dropdown-menu-end">
                                                            <li>
                                                                <button
                                                                    className="dropdown-item"
                                                                    onClick={() => openContact(item)}
                                                                >
                                                                    <i className="bi bi-pencil me-2" /> Edit
                                                                </button>
                                                            </li>
                                                            <li>
                                                                <button
                                                                    className="dropdown-item text-danger"
                                                                    onClick={() => deleteContact(item)}
                                                                >
                                                                    <i className="bi bi-trash me-2" /> Delete
                                                                </button>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>

                                                <div className="mt-3 small">
                                                    {item.attributes.email && (
                                                        <div className="mb-1">
                                                            <i className="bi bi-envelope text-secondary me-2" />
                                                            {item.attributes.email}
                                                        </div>
                                                    )}
                                                    {item.attributes.phone && (
                                                        <div className="mb-1">
                                                            <i className="bi bi-telephone text-secondary me-2" />
                                                            {item.attributes.phone}
                                                        </div>
                                                    )}
                                                    {item.attributes.company && (
                                                        <div>
                                                            <i className="bi bi-building text-secondary me-2" />
                                                            {item.attributes.company}
                                                        </div>
                                                    )}
                                                </div>

                                                {(item.attributes.primary || item.attributes.vip) && (
                                                    <div className="d-flex gap-2 mt-3">
                                                        {item.attributes.primary && (
                                                            <span className="badge bg-primary bg-opacity-10 text-primary">
                                                                Primary
                                                            </span>
                                                        )}
                                                        {item.attributes.vip && (
                                                            <span className="badge bg-warning bg-opacity-10 text-dark">
                                                                VIP
                                                            </span>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-4">
                                    <i className="bi bi-person-lines-fill text-secondary fs-3" />
                                    <p className="text-secondary small mt-2 mb-0">No contacts have been added.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Assigned roles, subjects and classes */}
                    <div className="card border-0 shadow-sm">
                        <div className="card-header bg-white border-bottom-0 px-4 pt-4 pb-0">
                            <h6 className="fw-semibold mb-1">Assignments</h6>
                            <p className="text-secondary small mb-0">
                                Your current roles, subjects and class assignments.
                            </p>
                        </div>

                        <div className="card-body p-4">
                            <div className="row g-4">
                                <div className="col-md-4">
                                    <div className="small fw-semibold text-secondary mb-3">ROLES</div>
                                    {roles.length ? roles.map((item) => (
                                        <div className="d-flex align-items-center gap-2 mb-2" key={item.id}>
                                            <i className="bi bi-shield-check text-secondary" />
                                            <span className="small">{item.attributes.name}</span>
                                        </div>
                                    )) : (
                                        <div className="text-secondary small">No roles assigned.</div>
                                    )}
                                </div>

                                <div className="col-md-4">
                                    <div className="small fw-semibold text-secondary mb-3">SUBJECTS</div>
                                    {subjects.length ? subjects.map((item) => (
                                        <div className="d-flex align-items-center gap-2 mb-2" key={item.id}>
                                            <i className="bi bi-book text-secondary" />
                                            <span className="small">{item.attributes.name}</span>
                                        </div>
                                    )) : (
                                        <div className="text-secondary small">No subjects assigned.</div>
                                    )}
                                </div>

                                <div className="col-md-4">
                                    <div className="small fw-semibold text-secondary mb-3">CLASSES</div>
                                    {classes.length ? classes.map((item) => (
                                        <div className="d-flex align-items-center gap-2 mb-2" key={item.id}>
                                            <i className="bi bi-people text-secondary" />
                                            <span className="small">{item.attributes.name}</span>
                                        </div>
                                    )) : (
                                        <div className="text-secondary small">No classes assigned.</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Address and contact form */}
            {modal && (
                <>
                    <div className="modal-backdrop fade show" />
                    <div
                        className="modal fade show d-block"
                        tabIndex="-1"
                        role="dialog"
                        aria-modal="true"
                    >
                        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                            <div className="modal-content border-0 shadow">
                                <div className="modal-header">
                                    <div>
                                        <h5 className="modal-title fw-semibold">
                                            {modal === 'address'
                                                ? `${record?.id ? 'Edit' : 'Add'} address`
                                                : `${record?.id ? 'Edit' : 'Add'} contact`}
                                        </h5>
                                        <p className="text-secondary small mb-0">
                                            {modal === 'address'
                                                ? 'Enter the address details below.'
                                                : 'Enter the contact details below.'}
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => setModal(null)}
                                        disabled={saving}
                                    />
                                </div>

                                {modal === 'address' ? (
                                    <form onSubmit={saveAddress} className="overflow-auto pb-3">
                                        <div className="modal-body">
                                            <div className="row g-3">
                                                <div className="col-12">
                                                    <label className="form-label small fw-medium">Address type</label>
                                                    <select
                                                        className="form-select"
                                                        value={address.type}
                                                        onChange={(event) => setAddress({
                                                            ...address,
                                                            type: event.target.value,
                                                        })}
                                                    >
                                                        <option value="residential">Residential</option>
                                                        <option value="mailing">Mailing</option>
                                                        <option value="business">Business</option>
                                                    </select>
                                                </div>

                                                <div className="col-12">
                                                    <label className="form-label small fw-medium">Street address</label>
                                                    <input
                                                        className="form-control"
                                                        value={address.street}
                                                        onChange={(event) => setAddress({
                                                            ...address,
                                                            street: event.target.value,
                                                        })}
                                                        required
                                                    />
                                                </div>

                                                <div className="col-12">
                                                    <label className="form-label small fw-medium">Address line 2</label>
                                                    <input
                                                        className="form-control"
                                                        value={address.street2}
                                                        onChange={(event) => setAddress({
                                                            ...address,
                                                            street2: event.target.value,
                                                        })}
                                                    />
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label small fw-medium">City</label>
                                                    <input
                                                        className="form-control"
                                                        value={address.city}
                                                        onChange={(event) => setAddress({
                                                            ...address,
                                                            city: event.target.value,
                                                        })}
                                                    />
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label small fw-medium">State / Parish</label>
                                                    <input
                                                        className="form-control"
                                                        value={address.state}
                                                        onChange={(event) => setAddress({
                                                            ...address,
                                                            state: event.target.value,
                                                        })}
                                                    />
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label small fw-medium">Postal code</label>
                                                    <input
                                                        className="form-control"
                                                        value={address.zip}
                                                        onChange={(event) => setAddress({
                                                            ...address,
                                                            zip: event.target.value,
                                                        })}
                                                    />
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label small fw-medium">Country</label>
                                                    <input
                                                        className="form-control"
                                                        value={address.country}
                                                        onChange={(event) => setAddress({
                                                            ...address,
                                                            country: event.target.value,
                                                        })}
                                                    />
                                                </div>

                                                <div className="col-12">
                                                    <div className="form-check">
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            id="sameAsMailing"
                                                            checked={address.sameAsMailing}
                                                            onChange={(event) => setAddress({
                                                                ...address,
                                                                sameAsMailing: event.target.checked,
                                                            })}
                                                        />
                                                        <label className="form-check-label small" htmlFor="sameAsMailing">
                                                            Use as mailing address
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="modal-footer">
                                            <button
                                                type="button"
                                                className="btn btn-light"
                                                onClick={() => setModal(null)}
                                                disabled={saving}
                                            >
                                                Cancel
                                            </button>
                                            <button type="submit" className="btn btn-primary" disabled={saving}>
                                                {saving ? 'Saving...' : 'Save address'}
                                            </button>
                                        </div>
                                    </form>
                                ) : (
                                    <form onSubmit={saveContact} className="overflow-auto pb-3">
                                        <div className="modal-body">
                                            <div className="row g-3">
                                                <div className="col-md-6">
                                                    <label className="form-label small fw-medium">Contact name</label>
                                                    <input
                                                        className="form-control"
                                                        value={contact.name}
                                                        onChange={(event) => setContact({
                                                            ...contact,
                                                            name: event.target.value,
                                                        })}
                                                        required
                                                    />
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label small fw-medium">Title</label>
                                                    <input
                                                        className="form-control"
                                                        value={contact.title}
                                                        onChange={(event) => setContact({
                                                            ...contact,
                                                            title: event.target.value,
                                                        })}
                                                    />
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label small fw-medium">Email</label>
                                                    <input
                                                        type="email"
                                                        className="form-control"
                                                        value={contact.email}
                                                        onChange={(event) => setContact({
                                                            ...contact,
                                                            email: event.target.value,
                                                        })}
                                                    />
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label small fw-medium">Phone</label>
                                                    <input
                                                        className="form-control"
                                                        value={contact.phone}
                                                        onChange={(event) => setContact({
                                                            ...contact,
                                                            phone: event.target.value,
                                                        })}
                                                    />
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label small fw-medium">Company</label>
                                                    <input
                                                        className="form-control"
                                                        value={contact.company}
                                                        onChange={(event) => setContact({
                                                            ...contact,
                                                            company: event.target.value,
                                                        })}
                                                    />
                                                </div>

                                                <div className="col-md-6">
                                                    <label className="form-label small fw-medium">Relationship</label>
                                                    <input
                                                        className="form-control"
                                                        value={contact.relationship}
                                                        onChange={(event) => setContact({
                                                            ...contact,
                                                            relationship: event.target.value,
                                                        })}
                                                    />
                                                </div>

                                                <div className="col-12">
                                                    <label className="form-label small fw-medium">Contact type</label>
                                                    <select
                                                        className="form-select"
                                                        value={contact.type}
                                                        onChange={(event) => setContact({
                                                            ...contact,
                                                            type: event.target.value,
                                                        })}
                                                    >
                                                        <option value="emergency">Emergency</option>
                                                        <option value="personal">Personal</option>
                                                        <option value="business">Business</option>
                                                        <option value="other">Other</option>
                                                    </select>
                                                </div>

                                                <div className="col-12">
                                                    <label className="form-label small fw-medium">Notes</label>
                                                    <textarea
                                                        className="form-control"
                                                        rows="2"
                                                        value={contact.note}
                                                        onChange={(event) => setContact({
                                                            ...contact,
                                                            note: event.target.value,
                                                        })}
                                                    />
                                                </div>

                                                <div className="col-12 d-flex gap-4">
                                                    <div className="form-check">
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            id="primaryContact"
                                                            checked={contact.primary}
                                                            onChange={(event) => setContact({
                                                                ...contact,
                                                                primary: event.target.checked,
                                                            })}
                                                        />
                                                        <label className="form-check-label small" htmlFor="primaryContact">
                                                            Primary contact
                                                        </label>
                                                    </div>

                                                    <div className="form-check">
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            id="vipContact"
                                                            checked={contact.vip}
                                                            onChange={(event) => setContact({
                                                                ...contact,
                                                                vip: event.target.checked,
                                                            })}
                                                        />
                                                        <label className="form-check-label small" htmlFor="vipContact">
                                                            VIP
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="modal-footer">
                                            <button
                                                type="button"
                                                className="btn btn-light"
                                                onClick={() => setModal(null)}
                                                disabled={saving}
                                            >
                                                Cancel
                                            </button>
                                            <button type="submit" className="btn btn-primary" disabled={saving}>
                                                {saving ? 'Saving...' : 'Save contact'}
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

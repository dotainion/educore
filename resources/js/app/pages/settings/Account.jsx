import { useState } from 'react';
import { FiLock, FiSave } from 'react-icons/fi';

export const Account = () => {
    const [account, setAccount] = useState({
        firstName: '',
        lastName: '',
        email: '',
        gender: '',
        contact: '',
        dob: '',
    });

    const [password, setPassword] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    const handleAccountChange = (e) => {
        const { name, value } = e.target;
        setAccount((current) => ({ ...current, [name]: value }));
    };

    const handlePasswordChange = (e) => {
        const { name, value } = e.target;
        setPassword((current) => ({ ...current, [name]: value }));
    };

    const handleAccountSubmit = (e) => {
        e.preventDefault();
        // Connect to your authenticated-user profile API.
    };

    const handlePasswordSubmit = (e) => {
        e.preventDefault();

        if (password.newPassword !== password.confirmPassword) {
            alert('The new passwords do not match.');
            return;
        }

        // Connect to your password-change API.
    };

    return (
        <>
            <form onSubmit={handleAccountSubmit}>
                <div className="mb-4">
                    <h5 className="fw-bold mb-1">My Account</h5>
                    <p className="text-secondary mb-0">
                        Update your personal information.
                    </p>
                </div>

                <div className="row g-4">
                    <div className="col-12 col-md-6">
                        <label className="form-label fw-semibold">First name</label>
                        <input
                            type="text"
                            name="firstName"
                            className="form-control"
                            value={account.firstName}
                            onChange={handleAccountChange}
                            autoComplete="given-name"
                            required
                        />
                    </div>

                    <div className="col-12 col-md-6">
                        <label className="form-label fw-semibold">Last name</label>
                        <input
                            type="text"
                            name="lastName"
                            className="form-control"
                            value={account.lastName}
                            onChange={handleAccountChange}
                            autoComplete="family-name"
                            required
                        />
                    </div>

                    <div className="col-12">
                        <label className="form-label fw-semibold">Email address</label>
                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            value={account.email}
                            onChange={handleAccountChange}
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="col-12 col-md-6">
                        <label className="form-label fw-semibold">Gender</label>
                        <select
                            name="gender"
                            className="form-select"
                            value={account.gender}
                            onChange={handleAccountChange}
                        >
                            <option value="">Select gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="col-12 col-md-6">
                        <label className="form-label fw-semibold">Contact number</label>
                        <input
                            type="tel"
                            name="contact"
                            className="form-control"
                            value={account.contact}
                            onChange={handleAccountChange}
                            autoComplete="tel"
                        />
                    </div>

                    <div className="col-12 col-md-6">
                        <label className="form-label fw-semibold">Date of birth</label>
                        <input
                            type="date"
                            name="dob"
                            className="form-control"
                            value={account.dob}
                            onChange={handleAccountChange}
                        />
                    </div>
                </div>

                <div className="d-flex justify-content-end border-top mt-4 pt-3">
                    <button type="submit" className="btn btn-primary px-4">
                        <FiSave className="me-2" />
                        Save profile
                    </button>
                </div>
            </form>

            <hr className="my-5" />

            <form onSubmit={handlePasswordSubmit}>
                <div className="d-flex align-items-center gap-2 mb-1">
                    <FiLock className="text-primary fs-5" />
                    <h5 className="fw-bold mb-0">Change password</h5>
                </div>

                <p className="text-secondary mb-4">
                    Update your password to keep your account secure.
                </p>

                <div className="row g-4">
                    <div className="col-12">
                        <label className="form-label fw-semibold">Current password</label>
                        <input
                            type="password"
                            name="currentPassword"
                            className="form-control"
                            value={password.currentPassword}
                            onChange={handlePasswordChange}
                            autoComplete="current-password"
                            required
                        />
                    </div>

                    <div className="col-12 col-md-6">
                        <label className="form-label fw-semibold">New password</label>
                        <input
                            type="password"
                            name="newPassword"
                            className="form-control"
                            value={password.newPassword}
                            onChange={handlePasswordChange}
                            autoComplete="new-password"
                            minLength="8"
                            required
                        />
                    </div>

                    <div className="col-12 col-md-6">
                        <label className="form-label fw-semibold">Confirm new password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            className="form-control"
                            value={password.confirmPassword}
                            onChange={handlePasswordChange}
                            autoComplete="new-password"
                            minLength="8"
                            required
                        />
                    </div>
                </div>

                <div className="d-flex justify-content-end mt-4">
                    <button type="submit" className="btn btn-primary px-4">
                        <FiLock className="me-2" />
                        Update password
                    </button>
                </div>
            </form>
        </>
    );
};


import React, { useMemo } from 'react';
import { FiSettings } from 'react-icons/fi';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { routes } from '../routes/Routes';

export const SettingsLayout = () => {
    const location = useLocation();

    const path = routes.settings.absolute().navigation;
    const isHome = path.replace(/\/+$/, '') === location.pathname.replace(/\/+$/, '');

    const label = useMemo(()=>{
        return Object.keys(routes.settings).find((key)=>{
            return !['absolute', 'base'].includes(key) && 
                location.pathname === routes.settings.absolute()[key];
        });
    }, [path, location.pathname]);

    return (
        <div className="container-fluid">
            {!isHome && (
                <div className="d-flex gap-1 text-secondary small mb-3">
                    <Link to={path} className="d-inline-flex align-items-center gap-1 text-decoration-none link-secondary ">
                        <i className="bi bi-chevron-left"></i>
                        Settings
                    </Link>
                    <span>/</span>
                    <span className="text-capitalize">{label}</span>
                </div>
            )}

            <div className="mb-4">
                <div className="d-flex align-items-center gap-2 mb-1">
                    <FiSettings className="fs-4 text-primary" />
                    <h2 className="h4 fw-bold mb-0">Settings</h2>
                </div>
                <p className="text-secondary small mb-0">
                    Manage your school's configuration and account preferences.
                </p>
            </div>

            <div className="card border rounded-3 shadow-sm">
                <div className="card-body p-3 p-md-4 p-lg-5">
                    <Outlet />
                </div>
            </div>

        </div>
    );
};

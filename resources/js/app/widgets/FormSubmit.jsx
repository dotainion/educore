import { useEffect, useRef } from "react";
import { useForm } from "./Form";

export const FormSubmit = ({ className, children }) => {
    const { loading } = useForm();

    const color = className?.includes('-primary') ? 'white' : 'primary';

    return(
        <button
            type="submit"
            className={`btn ${className || ''} ${loading ? 'position-relative' : ''}`}
            disabled={loading}
        >
            <span>{children}</span>
            {loading && (
                <div className="position-absolute top-0 start-0 d-flex align-items-center justify-content-center w-100 h-100 bg-dark bg-opacity-25">
                    <div className={`spinner-border spinner-border-sm text-${color}`} role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            )}
        </button>
    )
}
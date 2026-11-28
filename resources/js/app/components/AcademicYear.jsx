import { useEffect, useRef, useState } from "react";
import { Dropdown } from "../widgets/Dropdown";

export const AcademicYear = ({ parentClassName, className, sm, useCurrentDefaultAcademicYear, onChange, value, defaultValue, disabled }) => {
    const [years, setYears] = useState([]);
    const [loading, setLoading] = useState(false);

    const hasRunRef = useRef(null);

    const appendSixMonths = (year) => {
        setYears((prevs) => [
            ...prevs, 
            ...Array.from({ length: 6 }, (_, i) => Number(year) - (i + 1)
        )]);
    };

    const appendMore = (e) => {
        e.stopPropagation();
        setLoading(true);
        setTimeout(() => {
            appendSixMonths(years[years.length -1]);
            setLoading(false)
        }, 1000);
    };

    useEffect(()=>{
        if(!useCurrentDefaultAcademicYear) return;
        const year = new Date().getFullYear();
        onChange({ value: `${year} - ${(year +1)}` });
    }, [useCurrentDefaultAcademicYear]);

    useEffect(() => {
        if(!hasRunRef.current) {
            hasRunRef.current = true;
            setYears([new Date().getFullYear()]);
            appendSixMonths(new Date().getFullYear());
        }
    }, []);

    return(
        <div className={`input-group ${sm ? 'input-group-sm' : ''} flex-nowrap`}>
            <span className="input-group-text input-group-text-sm bg-body">
                <i className="bi bi-calendar-range"></i>
            </span>
            <Dropdown
                parentClassName={parentClassName || ''}
                className={`form-control border rounded-start-0 w-100 ${className} ${sm ? 'form-control-sm' : ''}`}
                as="select"
                placeholder="Choose academic year"
                value={value}
                defaultValue={defaultValue}
                disabled={disabled}
                options={[
                    ...years.map(year => ({ value: `${year} - ${year +1}` })),
                    {
                        className: "text-primary",
                        label: <span className="w-100 d-flex align-items-center justify-content-between gap-3">
                            +Year
                            {loading && (
                                <div className="spinner-border spinner-border-sm text-primary" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                            )}
                        </span>,
                        value: 'ADD-MORE-YEAR',
                        disabled: true,
                        onClick: appendMore
                    }
                ]}
                onChange={onChange}
            />
        </div>
    )
}
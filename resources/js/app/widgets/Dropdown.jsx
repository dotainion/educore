
import { useEffect, useRef, useState } from "react";

export const Dropdown = ({
    as = 'dropdown',
    btnContent = 'Dropdown button',
    placeholder = 'Select an option',
    options = [],
    disabled,
    parentClassName,
    className,
    onChange,
    value,
    defaultValue,
    loading,
    multiple = false
}) => {
    const [selected, setSelected] = useState(multiple ? [] : null);

    const defaultDidSetRef = useRef(false);

    useEffect(() => {
        if (!options?.length) {
            setSelected(multiple ? [] : null);
            return;
        }

        if (multiple) {
            const values = Array.isArray(value) ? value : [];

            setSelected(
                options.filter(option =>
                    values.includes(option?.value)
                )
            );
        } else {
            const found = options.find(option =>
                option?.value === value
            );

            setSelected(found || null);
        }
    }, [value, options, multiple]);

    const onSelect = (option, e) => {
        defaultDidSetRef.current = true;

        option?.onClick?.(e);

        if (disabled || option?.disabled) return;

        if (multiple) {
            e.stopPropagation();
            const exists = selected.some(
                item => item?.value === option?.value
            );

            const updated = exists
                ? selected.filter(
                    item => item?.value !== option?.value
                )
                : [...selected, option];

            setSelected(updated);
            onChange?.(updated, e);
        } else {
            setSelected(option);
            onChange?.(option, e);
        }
    };

    const isSelected = (option) => {
        if (multiple) {
            return selected.some(
                item => item?.value === option?.value
            );
        }

        return selected?.value === option?.value;
    };

    const getSelectedLabel = () => {
        if (multiple) {
            return selected.length
                ? selected.map(item => item?.label || item?.value).join(', ')
                : '';
        }

        return selected?.label || selected?.value || '';
    };

    useEffect(()=>{
        if(defaultDidSetRef.current || !options.length || !defaultValue && defaultValue !== '') return;
        const found = options.find((opt)=> opt.value === defaultValue || !opt.value && opt.label === defaultValue);
        if(found) setSelected(multiple ? [found] : found);
    }, [defaultValue, options]);

    return (
        <div className={`dropdown ${parentClassName || ''}`}>
            <button
                className={`dropdown-toggle d-flex align-items-center gap-1 ${className || ''}`}
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                disabled={disabled}
            >
                {loading ? (
                    <div className="spinner-border spinner-border-sm" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                ) : (
                    <span className="d-block text-start text-truncate w-100">
                        {as === 'dropdown'
                            ? btnContent
                            : getSelectedLabel() || placeholder || btnContent
                        }
                    </span>
                )}
            </button>

            <ul
                className="dropdown-menu overflow-auto"
                style={{ maxHeight: '50vh' }}
            >
                {!loading && options.map((option, key) => (
                    <li key={`option-${key}-${option?.value}`}>
                        <button
                            type="button"
                            className={`dropdown-item d-flex align-items-center gap-2 ${
                                isSelected(option) ? 'active' : ''
                            } ${option?.className || ''}`}
                            onClick={(e) => onSelect(option, e)}
                        >
                            {multiple && (
                                <input
                                    type="checkbox"
                                    className="form-check-input mt-0"
                                    checked={isSelected(option)}
                                    readOnly
                                    tabIndex={-1}
                                />
                            )}

                            <span>{option?.label || option?.value}</span>
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

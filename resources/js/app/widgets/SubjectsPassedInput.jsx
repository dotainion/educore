
import { useEffect, useRef, useState } from 'react';

export const SubjectsPassedInput = ({ name, className, sm, value = '0/100', onChange }) => {
    const parseValue = (value) => {
        const [passed = 0, total = 100] = String(value).split('/');
        return {
            passed: String(Math.min(Math.max(Number(passed) || 0, 0), 100)),
            total: String(Math.min(Math.max(Number(total) || 0, 0), 100))
        };
    };

    const [values, setValues] = useState(() => parseValue(value));

    const passedRef = useRef(null);
    const totalRef = useRef(null);

    useEffect(() => {
        setValues(parseValue(value));
    }, [value]);

    const updateValue = (field, input) => {
        let number = input.replace(/\D/g, '');

        if (number !== '') {
            number = String(Math.min(Number(number), 100));
        }

        const next = { ...values, [field]: number };

        if (number !== '') {
            if (field === 'passed' && next.total !== '') {
                next.passed = String(Math.min(Number(number), Number(next.total)));
            }

            if (field === 'total' && next.passed !== '') {
                next.total = String(Math.max(Number(number), Number(next.passed)));
            }
        }

        setValues(next);

        if (next.passed !== '' && next.total !== '') {
            onChange?.(`${next.passed}/${next.total}`);
        }
    };

    const handleKeyDown = (e, nextRef) => {
        if (e.key === '/' || e.key === 'Enter') {
            e.preventDefault();

            if (nextRef) {
                nextRef.current.focus();
                nextRef.current.select();
            } else {
                e.target.blur();
            }
        }
    };

    const handleBlur = (field) => {
        const next = {
            ...values,
            [field]: values[field] === '' ? '0' : values[field]
        };

        if (field === 'passed') {
            next.passed = String(Math.min(Number(next.passed), Number(next.total)));
        }

        if (field === 'total') {
            next.total = String(Math.max(Number(next.total), Number(next.passed)));
        }

        setValues(next);
        onChange?.(`${next.passed}/${next.total}`);
    };

    return (
        <div className={`input-group bg-white ${sm ? 'input-group-sm' : ''} ${className || ''}`}>
            <input
                ref={passedRef}
                name={name}
                type="text"
                inputMode="numeric"
                className="form-control text-center border-end-0"
                aria-label="Subjects passed"
                value={values.passed}
                maxLength={3}
                onChange={e => updateValue('passed', e.target.value)}
                onKeyDown={e => handleKeyDown(e, totalRef)}
                onBlur={() => handleBlur('passed')}
            />
            <span className="input-group-text px-2 bg-transparent">
                /
            </span>
            <input
                ref={totalRef}
                name={name}
                type="text"
                inputMode="numeric"
                className="form-control text-center border-start-0"
                aria-label="Total subjects"
                value={values.total}
                maxLength={3}
                onChange={e => updateValue('total', e.target.value)}
                onKeyDown={e => handleKeyDown(e, null)}
                onBlur={() => handleBlur('total')}
            />
        </div>
    );
};

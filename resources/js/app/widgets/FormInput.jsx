import { InputWrapper } from "./InputWrapper"

export const FormInput = ({ label, type, name, value, defaultValue, ariaLabel, min, max, required, className, parentClassName, placeholder, style, onChange }) => {
    return(
        <InputWrapper
            label={label}
            type={type}
            name={name}
            value={value}
            defaultValue={defaultValue}
            required={required}
            style={style}
            className={`form-control ${className}`}
            parentClassName={parentClassName}
            onChange={onChange}
            min={min}
            max={max}
            ariaLabel={ariaLabel}
        >
            {(props) => (
                <input {...{...props, placeholder} } />
            )}
        </InputWrapper>
    )
}
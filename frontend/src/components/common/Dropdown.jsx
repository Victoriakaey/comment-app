const baseStyles = "border rounded px-2 py-1 text-sm hover:cursor-pointer";

const Dropdown = ({
    id, 
    value,
    onChange,
    options,
    disabled = false,
    className = "",
}) => {

    return (
        <select
            id = {id}
            value = {value}
            onChange={onChange}
            disabled={disabled}
            className={`${baseStyles} ${className} ${disabled ? "opacity-50" : "bg-white"}`}
        >
            {options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    )
}

export default Dropdown;
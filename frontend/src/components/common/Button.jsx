const baseStyles = "rounded px-2 py-1 text-sm transition hover:cursor-pointer";

const variantStyles = {
    outlined: {
        blue: "text-blue-500 hover:text-blue-700 bg-transparent border border-blue-500 hover:bg-blue-500 hover:text-white",
        red: "text-red-500 hover:text-red-700 bg-transparent border border-red-500 hover:bg-red-500 hover:text-white",
    },
    filled: {
        gray: "bg-gray-500 text-white hover:bg-gray-600",
        blue: "bg-blue-500 text-white hover:bg-blue-600",
    },
}

const Button = ({
    children,
    color = "blue",
    variant = "outlined",
    onClick,
    type = "button",
    disabled = false,
}) => {

    const styles = variantStyles[variant]?.[color] || variantStyles.outlined.blue;

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyles} ${styles} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
        >
            {children}
        </button>
    );

}

export default Button;

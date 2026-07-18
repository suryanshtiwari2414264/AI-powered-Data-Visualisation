function Button({
    children,
    variant = "primary",
    onClick,
    type = "button"
}) {

    const styles = {

        primary:
            "bg-blue-600 hover:bg-blue-700 text-white",

        secondary:
            "border border-blue-600 text-blue-600 hover:bg-blue-50",

        danger:
            "bg-red-600 text-white",

    };

    return (

        <button
            type={type}
            onClick={onClick}
            className={`px-6 py-3 rounded-xl font-semibold transition ${styles[variant]}`}
        >

            {children}

        </button>

    );

}

export default Button;
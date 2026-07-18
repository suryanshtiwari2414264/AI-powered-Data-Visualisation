function Input({

    placeholder,

    type = "text"

}) {

    return (

        <input

            type={type}

            placeholder={placeholder}

            className="w-full border rounded-xl px-4 py-3 outline-none focus:border-blue-600"

        />

    );

}

export default Input;
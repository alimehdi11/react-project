import { useFormik } from "formik";
import * as Yup from "yup";
import { NavLink, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const AuthForm = () => {
    const { formName } = useParams();
    const isLogin = formName === "login";

    // 🔹 Initial Values
    const initialValues = {
        name: "",
        email: "",
        password: "",
    };

    const validationSchema = Yup.object({
        ...(!isLogin && { name: Yup.string().min(3).required() }),
        email: Yup.string()
            .email("Invalid email address")
            .required("Email is required"),
        password: Yup.string()
            .min(8, "Password must be 8 characters long")
            .required("Password is required"),
    });


    const onSubmit = async (values, { resetForm }) => {
        const { data: users } = await axios.get("http://localhost:3000/users");
        if (isLogin) {
            const user = users.find(user => user.email === values.email && user.password === values.password);
            if (!user) return toast.error("Invalid email or password");
            toast.success("Login successful!");
        } else {
            const user = users.find(user => user.email === values.email);
            if (user) return toast.error("User with this email already exists");
            await axios.post("http://localhost:3000/users", values)
            toast.success("Registration successful!");
        }
        localStorage.setItem("token", values.email);
        resetForm();
    }

    // 🔹 Formik Hook
    const { handleChange, handleBlur, handleSubmit, values, errors, touched } = useFormik({ initialValues, validationSchema, onSubmit });



    return (
        <div className="flex justify-center items-center min-h-[82vh] bg-gray-100 dark:bg-gray-800 px-4">
            <div className="bg-white dark:bg-gray-900 shadow-md dark:shadow-gray-700 rounded-lg p-8 w-full max-w-md">

                <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800 dark:text-gray-200">
                    {isLogin ? "Login" : "Create an Account"}
                </h2>

                {/* Form */}
                <form className="space-y-4" onSubmit={handleSubmit}>

                    {/* Full Name (only for Signup) */}
                    {!isLogin && (
                        <div>
                            <label className="text-gray-600 dark:text-gray-300">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.name}
                                className="w-full mt-1 p-2 border rounded-md outline-blue-600 dark:bg-gray-800 dark:text-white"
                            />
                            {touched.name && errors.name && (
                                <p className="text-red-600 text-sm">{errors.name}</p>
                            )}
                        </div>
                    )}

                    {/* Email */}
                    <div>
                        <label className="text-gray-600 dark:text-gray-300">Email</label>
                        <input
                            type="email"
                            name="email"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.email}
                            className="w-full mt-1 p-2 border rounded-md outline-blue-600 dark:bg-gray-800 dark:text-white"
                        />
                        {touched.email && errors.email && (
                            <p className="text-red-600 text-sm">{errors.email}</p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label className="text-gray-600 dark:text-gray-300">Password</label>
                        <input
                            type="password"
                            name="password"
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.password}
                            className="w-full mt-1 p-2 border rounded-md outline-blue-600 dark:bg-gray-800 dark:text-white"
                        />
                        {touched.password && errors.password && (
                            <p className="text-red-600 text-sm">{errors.password}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white py-2 rounded-md transition"
                    >
                        {isLogin ? "Login" : "Signup"}
                    </button>
                </form>

                {/* Toggle Forms */}
                <p className="text-center text-gray-600 dark:text-gray-300 mt-4">
                    {isLogin ? (
                        <>
                            Don't have an account?{" "}
                            <NavLink to="/form/signup" className="text-blue-600 dark:text-blue-400 hover:underline">
                                Signup
                            </NavLink>
                        </>
                    ) : (
                        <>
                            Already have an account?{" "}
                            <NavLink to="/form/login" className="text-blue-600 dark:text-blue-400 hover:underline">
                                Login
                            </NavLink>
                        </>
                    )}
                </p>

            </div>
        </div>
    );
};

export default AuthForm;

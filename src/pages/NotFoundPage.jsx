import { NavLink } from "react-router-dom"

const NotFoundPage = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[84.6vh]">
            <h1 className="text-7xl font-bold">404</h1>
            <p className="text-lg mt-4 text-gray-600">
                Oops! The page you're looking for can't be found.
            </p>

            <NavLink
                to="/"
                className="mt-6 px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition"
            >
                Go Back Home
            </NavLink>
        </div>
    )
}

export default NotFoundPage

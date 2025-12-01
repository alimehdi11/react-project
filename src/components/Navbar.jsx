import { NavLink, Link } from 'react-router-dom'

const Navbar = () => {

    return (
        <nav className="bg-white dark:bg-gray-900 shadow dark:shadow-gray-700">
            <div className="flex items-center justify-between px-6 py-4">

                {/* Left Navigation */}
                <ul className="flex items-center gap-6">
                    <li><NavLink to="/" className="text-gray-700 dark:text-gray-200 hover:text-blue-600">Home</NavLink></li>
                    <li><NavLink to="/about" className="text-gray-700 dark:text-gray-200 hover:text-blue-600">About</NavLink></li>
                    <li><NavLink to="/contact" className="text-gray-700 dark:text-gray-200 hover:text-blue-600">Contact</NavLink></li>
                    <li><NavLink to="/services" className="text-gray-700 dark:text-gray-200 hover:text-blue-600">Services</NavLink></li>
                </ul>

                {/* Right Buttons */}
                <div className="flex items-center gap-4">
                    <Link to="/form/login" className="px-4 py-2 border border-blue-600 rounded-md text-blue-600 dark:border-blue-400 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-gray-700 transition">Login</Link>
                    <Link to="/form/signup" className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-md hover:bg-blue-700 dark:hover:bg-blue-600 transition">Signup</Link>
                </div>
            </div>
        </nav>
    )
}

export default Navbar

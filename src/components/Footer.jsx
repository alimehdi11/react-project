const Footer = () => {
    return (
        <footer className="bg-white dark:bg-black dark:text-gray-400  py-6">
            <div className="container mx-auto text-center">
                <p className="text-sm">
                    © {new Date().getFullYear()} Your Company. All rights reserved.
                </p>
            </div>
        </footer>
    )
}

export default Footer

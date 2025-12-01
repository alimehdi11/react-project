import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import AuthForm from "./pages/AuthForm"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import NotFoundPage from "./pages/NotFoundPage"
import { Slide, ToastContainer } from "react-toastify"
const App = () => {
  return (
    <Router>
      <Navbar />
      <div className="bg-gray-100 dark:bg-gray-800 dark:text-white min-h-[84.6vh] px-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/form/:formName" element={<AuthForm />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <Footer />
      <ToastContainer
        position="top-right"
        autoClose={1300}
        limit={3}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Slide}
      />
    </Router>
  )
}

export default App

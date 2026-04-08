import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import HowItWorks from "./pages/HowItWorks";
import PromptLibrary from "./pages/PromptLibrary";
import Pricing from "./pages/Pricing";
import Consultants from "./pages/Consultants";
import Contact from "./pages/Contact";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import ScrollToTop from "./pages/ScrollToTop";

import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>

        {/* Pages WITH navbar */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/promptlibrary" element={<PromptLibrary />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/consultants" element={<Consultants />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
        </Route>

        {/* Pages WITHOUT navbar */}
        <Route path="/adminlogin" element={<AdminLogin />} />
        <Route path="/admindashboard" element={<AdminDashboard />} />

      </Routes>
    </>
  );
}

export default App;
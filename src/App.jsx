import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Loading from "./Components/Loading";
import Layout from "./Components/Layout";
import { ThemeProvider } from "./context/ThemeContext";

// Pages
import Home from "./Pages/Home";
import Courses from "./Pages/Courses";
import History from "./Pages/History";
import Users from "./Pages/Users";
import Login from "./Components/Login";
import Register from "./Components/Register";
import ForgotPassword from "./Components/ForgotPassword";
import Contact from "./Components/Contact";
import FirstPage from "./Components/FirstPage";
import CourseDetail from "./Components/CourseDetail";
import Profile from "./Components/Profile";
import Payment from "./Components/PaymentPage";
import VideoCourses from "./Components/VideoCourses";
import MyCourse from "./Pages/MyCourse";

function AppContent() {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      {loading && <Loading />}

      <Routes>
        <Route path="/" element={<FirstPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/video-courses" element={<VideoCourses />} />
          <Route path="/video-course/:id" element={<VideoCourses />} />
          <Route path="/users" element={<Users />} />
          <Route path="/history" element={<History />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/my-course/:id" element={<MyCourse />} />
        </Route>

        <Route
          path="*"
          element={
            <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
              <div className="text-center p-10 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl">
                <h1 className="text-6xl font-bold text-red-600 mb-4">404</h1>
                <p className="text-2xl text-gray-700 dark:text-gray-200 mb-8">
                  Sahifa topilmadi
                </p>
                <button
                  onClick={() => window.history.back()}
                  className="px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold text-xl hover:scale-105 transition"
                >
                  Orqaga qaytish
                </button>
              </div>
            </div>
          }
        />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}

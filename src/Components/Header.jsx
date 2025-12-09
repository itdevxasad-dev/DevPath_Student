import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FiSun, FiMoon, FiMenu, FiX, FiHome, FiBook, FiClock, FiUser, FiLogOut } from "react-icons/fi";
import Logo from "../assets/icons/Devpath__logo.png";

import { useTheme } from "../context/ThemeContext";
export default function Header() {
  const { isDark, toggleTheme } = useTheme();
  const [openMenu, setOpenMenu] = useState(false);
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const menuItems = [
    { name: "Bosh sahifa", to: "/home", icon: <FiHome /> },
    { name: "Kurslarim", to: "/courses", icon: <FiBook /> },
    { name: "History", to: "/history", icon: <FiClock /> },
    { name: "Profil", to: "/profile", icon: <FiUser /> },
  ];

  return (
    <header className="w-full fixed top-0 left-0 z-50">
      <div className="w-full  flex items-center justify-between px-4 sm:px-10 py-3">
        <div className="h-12 rounded-[5px] bg-white dark:bg-gray-800 shadow-md flex items-center justify-center border border-gray-100 dark:border-gray-700 cursor-pointer transition-colors duration-300">
          <img src={Logo} className="w-12" alt="Logo" />
        </div>

        <div className="hidden md:flex items-center gap-6 sm:gap-10 bg-white/90 dark:bg-gray-800/90 shadow-lg border border-gray-200 dark:border-gray-700 rounded-[20px] p-[10px] sm:px-10 py-2 opacity-90 transition-colors duration-300">
          <NavLink
            to="/home"
            className={({ isActive }) =>
              `text-sm font-medium hover:text-blue-600 transition-colors duration-300 ${isActive ? "text-blue-600" : "text-gray-700 dark:text-gray-200"}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/courses"
            className={({ isActive }) =>
              `text-sm font-medium hover:text-blue-600 transition-colors duration-300 ${isActive ? "text-blue-600" : "text-gray-700 dark:text-gray-200"}`
            }
          >
            Courses
          </NavLink>
          <NavLink
            to="/history"
            className={({ isActive }) =>
              `text-sm font-medium hover:text-blue-600 transition-colors duration-300 ${isActive ? "text-blue-600" : "text-gray-700 dark:text-gray-200"}`
            }
          >
            History
          </NavLink>

          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center hover:bg-blue-700 transition-colors duration-300"
          >
            {isDark ? <FiMoon className="text-white" size={20} /> : <FiSun className="text-white" size={20} />}
          </button>
        </div>

        <div className="flex items-center gap-4 relative">

          <button
            onClick={() => setOpenMenu(!openMenu)}
            className="md:hidden w-12 h-12 rounded-2xl bg-white dark:bg-gray-800 shadow-md border border-gray-100 dark:border-gray-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300"
          >
            {openMenu ? <FiX className="text-red-500" size={22} /> : <FiMenu className="text-blue-600" size={22} />}
          </button>

          <div
            className="w-12 h-12 rounded-2xl overflow-hidden shadow-md border border-gray-100 cursor-pointer hover:ring-2 hover:ring-blue-400 transition-all duration-300"
            onClick={() => navigate("/profile")}
          >
            <img
              src={currentUser?.image || "https://i.pravatar.cc/200?img=12"}
              className="w-full h-full object-cover"
              alt="Profile"
            />
          </div>

          <div
            className={`
              absolute right-0 top-[70px] w-56 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700
              p-4 z-50 flex flex-col gap-3
              transition-all duration-300 ease-in-out
              ${openMenu ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-5 pointer-events-none"}
            `}
          >
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-black dark:text-white">{currentUser?.firstName || "User"}</span>
            </p>
            <hr />

            {menuItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.to}
                className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200 hover:text-blue-600 transition-colors duration-300"
                onClick={() => setOpenMenu(false)}
              >
                {item.icon} {item.name}
              </NavLink>
            ))}

            <button
              onClick={() => {
                localStorage.removeItem("currentUser");
                navigate("/login");
              }}
              className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700 transition-colors duration-300"
            >
              <FiLogOut /> Chiqish
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

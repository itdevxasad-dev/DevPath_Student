import React, { useState, useEffect } from "react";
import { LogOut, BookOpen, Save, ChevronDown, ArrowLeft, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [city, setCity] = useState("Toshkent");
  const [gender, setGender] = useState("Erkak");
  const [message, setMessage] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const navigate = useNavigate();

  const cities = ["Toshkent", "Samarqand", "Buxoro", "Andijon", "Farg'ona", "Namangan", "Xorazm", "Qashqadaryo"];
  const genders = ["Erkak", "Ayol"];

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser || !currentUser.firstName || !currentUser.lastName) {
      navigate("/login");
    } else {
      setUser(currentUser);
      setFirstName(currentUser.firstName || "");
      setLastName(currentUser.lastName || "");
      setCity(currentUser.city || "Toshkent");
      setGender(currentUser.gender || "Erkak");
    }
    setIsVisible(true);
  }, [navigate]);

  const handleSave = () => {
    if (!user) return;

    const updatedUser = { ...user, firstName, lastName, city, gender };
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const idx = users.findIndex(u => u.phone === user.phone);
    if (idx !== -1) {
      users[idx] = { ...users[idx], firstName, lastName, city, gender };
      localStorage.setItem("users", JSON.stringify(users));
    }

    setUser(updatedUser);
    setMessage("Ma'lumotlar saqlandi!");
    setTimeout(() => setMessage(""), 2000);
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20 md:pt-24 pb-12 px-4">
      <div className="max-w-2xl mx-auto">

        <button
          onClick={() => navigate(-1)}
          className={`flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 mb-4 md:mb-6 text-base font-medium transition-all duration-500 hover:-translate-x-1 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
        >
          <ArrowLeft size={20} /> Orqaga
        </button>

        <div className={`text-center mb-6 md:mb-8 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="relative inline-block mb-3 md:mb-4">
            <img
              src={user.image || "https://i.pravatar.cc/150?img=12"}
              alt="Profile"
              className="w-20 h-20 md:w-28 md:h-28 rounded-xl md:rounded-2xl object-cover border-4 border-white dark:border-gray-700 shadow-lg transition-transform hover:scale-105 duration-300"
            />
          </div>

          <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm font-medium">Talaba</p>
          <h1 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mt-1">
            {firstName} {lastName}
          </h1>

          <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-3 md:mt-4">
            <button
              onClick={() => setShowLogoutModal(true)}
              className="flex items-center gap-1.5 md:gap-2 text-red-500 hover:text-red-600 font-medium text-xs md:text-sm transition hover:scale-105 duration-300"
            >
              <LogOut size={16} /> Chqish
            </button>
            <button
              onClick={() => navigate("/history")}
              className="flex items-center gap-1.5 md:gap-2 text-blue-600 hover:text-blue-700 font-medium text-xs md:text-sm transition hover:scale-105 duration-300"
            >
              <BookOpen size={16} /> Kurslarim
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 md:gap-2 text-blue-600 hover:text-blue-700 font-medium text-xs md:text-sm transition hover:scale-105 duration-300"
            >
              <Save size={16} /> Saqlash
            </button>
          </div>
        </div>

        {message && (
          <div className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-center py-2.5 md:py-3 rounded-xl mb-4 md:mb-6 font-medium text-sm md:text-base animate-pulse">
            {message}
          </div>
        )}

        <div className={`space-y-3 md:space-y-4 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <div className="relative">
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Ism"
                className="w-full px-3 md:px-4 py-3 md:py-4 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg md:rounded-xl text-sm md:text-base text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>
            <div className="relative">
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Familiya"
                className="w-full px-3 md:px-4 py-3 md:py-4 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg md:rounded-xl text-sm md:text-base text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <div className="relative">
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 md:px-4 py-3 md:py-4 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg md:rounded-xl text-sm md:text-base text-gray-900 dark:text-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition cursor-pointer"
              >
                {cities.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                <ChevronDown size={18} />
              </span>
            </div>
            <div className="relative">
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full px-3 md:px-4 py-3 md:py-4 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg md:rounded-xl text-sm md:text-base text-gray-900 dark:text-white appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition cursor-pointer"
              >
                {genders.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                <ChevronDown size={18} />
              </span>
            </div>
          </div>

          {/* Email Field */}
          <div className="relative">
            <input
              type="email"
              value={user.email || ""}
              disabled
              placeholder="Email"
              className="w-full px-3 md:px-4 py-3 md:py-4 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg md:rounded-xl text-sm md:text-base text-gray-500 dark:text-gray-400 placeholder-gray-400 cursor-not-allowed"
            />
          </div>

          {/* Phone Field with Change Button */}
          <div className="flex gap-2 md:gap-3">
            <div className="flex-1 relative">
              <div className="flex items-center gap-2 px-3 md:px-4 py-3 md:py-4 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg md:rounded-xl">
                <img
                  src="https://flagcdn.com/uz.svg"
                  alt="Uzbekistan"
                  className="w-7 h-5 rounded-sm shadow-sm"
                />
                <span className="text-gray-900 dark:text-white font-medium text-sm md:text-base">
                  {user.phone ? (
                    <>
                      +998 ({user.phone.slice(4, 6)}) {user.phone.slice(6, 9)} {user.phone.slice(9, 11)} {user.phone.slice(11)}
                    </>
                  ) : (
                    <span className="text-gray-500">Telefon raqam qo'shilmagan</span>
                  )}
                </span>
              </div>
            </div>
            <button className="px-3 md:px-6 py-3 md:py-4 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg md:rounded-xl transition text-xs md:text-sm whitespace-nowrap hover:scale-105 duration-300">
              O'zgartirish
            </button>
          </div>

        </div>

      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setShowLogoutModal(false)}
        >
          <div
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 md:p-8 max-w-sm w-full shadow-2xl transform transition-all duration-300 scale-100"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg md:text-xl font-bold text-center text-gray-900 dark:text-white mb-2">
              Rostanham
            </h3>
            <p className="text-center text-gray-600 dark:text-gray-300 mb-6">
              chiqmoqchimisiz ?
            </p>

            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="px-8 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-full transition hover:scale-105 duration-300"
              >
                Yo'q
              </button>
              <button
                onClick={handleLogout}
                className="px-8 py-2.5 bg-red-500 hover:bg-red-600 text-white font-medium rounded-full transition hover:scale-105 duration-300"
              >
                Ha
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

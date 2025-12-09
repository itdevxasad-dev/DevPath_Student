import React, { useState, useEffect } from "react";
import { Eye, EyeOff, Moon, Sun } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Logo from "../assets/icons/Devpath__logo.png"

const API_BASE_URL = 'http://localhost:3001/api';

export default function Login() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem("darkmode") === "true";
    (saved);
    if (saved) document.documentElement.classList.add("dark");
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("darkmode", String(newMode));
    document.documentElement.classList.toggle("dark", newMode);
  };

  const formatPhone = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 9);
    if (!digits) return "";
    if (digits.length <= 2) return `(${digits}`;
    if (digits.length <= 5) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2, 5)} ${digits.slice(5)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 5)} ${digits.slice(5, 7)} ${digits.slice(7)}`;
  };

  const handlePhoneChange = (e) => {
    const input = e.target.value;
    const digits = input.replace(/\D/g, "").slice(0, 9);
    setPhone(digits);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (phone.length !== 9) {
      setError("Telefon raqam to'liq emas (9 ta raqam kerak)");
      setLoading(false);
      return;
    }
    if (password.length < 1) {
      setError("Parol kiriting");
      setLoading(false);
      return;
    }

    try {
      const fullPhone = "+998" + phone;

      const response = await fetch(`${API_BASE_URL}/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: fullPhone,
          password: password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Telefon raqam yoki parol noto\'g\'ri');
        return;
      }

      localStorage.setItem('currentUser', JSON.stringify(data.data));
      localStorage.setItem('user', JSON.stringify(data.data));

      setTimeout(() => {
        navigate("/home");
      }, 500);
    } catch (error) {
      setError("Server bilan bog'lanishda xatolik");
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 py-8 transition-all duration-500 ${darkMode
      ? "bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950"
      : "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"
      }`}>
      <div className="w-full max-w-md">
        <div className={`rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl border ${darkMode
          ? "bg-slate-900/80 border-slate-800"
          : "bg-white/90 border-gray-200"
          }`}>

          <div className="flex justify-between items-center p-6">
            <div className="w-12 h-12  rounded-2xl flex items-center justify-center shadow-lg">
              <span className=""><img src={Logo} alt="" /></span>
            </div>
            <button
              onClick={toggleDarkMode}
              className={`p-3 rounded-2xl transition-all duration-300 shadow-md ${darkMode
                ? "bg-slate-800/70 hover:bg-slate-700 text-yellow-400"
                : "bg-gray-100 hover:bg-gray-200 text-indigo-600"
                }`}
            >
              {darkMode ? <Sun size={22} /> : <Moon size={22} />}
            </button>
          </div>

          <div className="px-8 pb-6 text-center">
            <h1 className={`text-4xl font-bold tracking-tight ${darkMode ? "text-white" : "text-gray-900"
              }`}>
              Log in
            </h1>
          </div>

          <div className="px-8 pb-10">
            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="relative">
                <div className={`flex items-center rounded-2xl overflow-hidden border-2 transition-all duration-300 ${darkMode
                  ? "border-slate-700 bg-slate-800/50 focus-within:border-blue-500"
                  : "border-gray-300 bg-gray-50 focus-within:border-blue-500"
                  }`}>
                  <div className={`flex items-center gap-3 px-5 py-4 ${darkMode ? "" : ""
                    }`}>
                    <img
                      src="https://flagcdn.com/uz.svg"
                      alt="Uzbekistan"
                      className="w-9 h-6 rounded-sm shadow-md"
                    />
                    <span className={`font-semibold text-base ${darkMode ? "text-gray-300" : "text-gray-700"
                      }`}>
                      +998
                    </span>
                  </div>

                  <input
                    type="text"
                    placeholder="(XX) XXX XX XX"
                    value={formatPhone(phone)}
                    onChange={handlePhoneChange}
                    className={`w-full px-5 py-4 text-lg bg-transparent focus:outline-none transition-all ${darkMode
                      ? "text-white placeholder-gray-500"
                      : "text-gray-800 placeholder-gray-400"
                      }`}
                  />
                </div>
              </div>

              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="Parol (6 ta belgi)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value.slice(0, 6))}
                  maxLength={6}
                  className={`w-full px-5 py-4 pr-14 rounded-2xl border-2 transition-all duration-300 focus:outline-none focus:border-blue-500 ${darkMode
                    ? "border-slate-700 bg-slate-800/50 text-white placeholder-gray-500"
                    : "border-gray-300 bg-gray-50 text-gray-800 placeholder-gray-400"
                    }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  {showPass ? (
                    <EyeOff size={22} className={darkMode ? "text-gray-400" : "text-gray-500"} />
                  ) : (
                    <Eye size={22} className={darkMode ? "text-gray-400" : "text-gray-500"} />
                  )}
                </button>
              </div>

              {error && (
                <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-center text-sm font-medium animate-pulse">
                  {error}
                </div>
              )}

              <div className="relative flex items-center my-8">
                <div className={`flex-grow border-t ${darkMode ? "border-gray-700" : "border-gray-300"}`}></div>

                <span
                  className={`px-3 text-sm font-medium ${darkMode ? "text-gray-400 bg-slate-900" : "text-gray-500 bg-white"
                    }`}
                >
                  OR
                </span>

                <div className={`flex-grow border-t ${darkMode ? "border-gray-700" : "border-gray-300"}`}></div>
              </div>


              <div className="text-center flex items-center gap-10 justify-center">
                <button
                  type="button"
                  onClick={() => navigate("/forgot-password")}
                  className="relative text-blue-500 text-sm font-medium transition-all duration-300 hover:text-blue-600 
               after:content-[''] after:absolute after:left-0 after:-bottom-0 after:w-0 after:h-[2px] 
               after:bg-blue-500 hover:after:w-full after:transition-all after:duration-300"
                >
                  Parolni unitdingizmi?
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/register")}
                  className="relative text-blue-500 text-sm font-medium transition-all duration-300 hover:text-blue-600 
               after:content-[''] after:absolute after:left-0 after:-bottom-0 after:w-0 after:h-[2px] 
               after:bg-blue-500 hover:after:w-full after:transition-all after:duration-300"
                >
                  Ro'yxatdan o'tish
                </button>
              </div>


              <button
                type="submit"
                disabled={loading}
                className="w-full mt-8 py-4.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-lg font-bold rounded-2xl shadow-xl transform transition-all duration-200 hover:scale-[1.02] active:scale-100 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? 'Kirilmoqda...' : 'Kirish'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
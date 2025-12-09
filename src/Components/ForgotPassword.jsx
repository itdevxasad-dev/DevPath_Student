import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Moon, Sun, ArrowLeft } from "lucide-react";
import Logo from "../assets/icons/Devpath__logo.png";

export default function ForgotPassword() {
    const [phone, setPhone] = useState("");
    const [foundPassword, setFoundPassword] = useState("");
    const [error, setError] = useState("");
    const [darkMode, setDarkMode] = useState(false);
    const navigate = useNavigate();

    const toggleDarkMode = () => {
        const newMode = !darkMode;
        setDarkMode(newMode);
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
        const digits = e.target.value.replace(/\D/g, "").slice(0, 9);
        setPhone(digits);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");
        setFoundPassword("");

        if (phone.length !== 9) {
            setError("Telefon raqam to'liq emas (9 ta raqam kerak)");
            return;
        }

        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const fullPhone = "998" + phone;
        const user = users.find(u => u.phone === fullPhone);

        if (!user) {
            setError("Bu telefon raqam ro'yxatdan o'tmagan");
            return;
        }

        setFoundPassword(user.password);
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
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg">
                            <img src={Logo} alt="DevPath" className="w-9 h-9 object-contain" />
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
                        <h1 className={`text-4xl font-bold tracking-tight ${darkMode ? "text-white" : "text-gray-900"}`}>
                            Parolni tiklash
                        </h1>
                        <p className={`mt-2 text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                            Telefon raqamingizni kiriting
                        </p>
                    </div>

                    <div className="px-8 pb-10">
                        <form onSubmit={handleSubmit} className="space-y-6">

                            <div className="relative">
                                <div className={`flex items-center rounded-2xl overflow-hidden border-2 transition-all duration-300 ${darkMode
                                        ? "border-slate-700 bg-slate-800/50 focus-within:border-blue-500"
                                        : "border-gray-300 bg-gray-50 focus-within:border-blue-500"
                                    }`}>
                                    <div className={`flex items-center gap-3 px-5 py-4`}>
                                        <img
                                            src="https://flagcdn.com/uz.svg"
                                            alt="Uzbekistan"
                                            className="w-9 h-6 rounded-sm shadow-md"
                                        />
                                        <span className={`font-semibold text-base ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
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

                            {error && (
                                <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-center text-sm font-medium animate-pulse">
                                    {error}
                                </div>
                            )}

                            {foundPassword && (
                                <div className="p-4 rounded-2xl bg-green-500/10 border border-green-500/30 text-center">
                                    <p className={`text-sm mb-2 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                                        Sizning parolingiz:
                                    </p>
                                    <p className="text-2xl font-bold text-green-500">{foundPassword}</p>
                                    <button
                                        type="button"
                                        onClick={() => navigate("/login")}
                                        className="mt-4 text-blue-500 hover:text-blue-400 text-sm font-medium underline"
                                    >
                                        Kirish sahifasiga o'tish
                                    </button>
                                </div>
                            )}

                            <button
                                type="submit"
                                className="w-full py-4.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-lg font-bold rounded-2xl shadow-xl transform transition-all duration-200 hover:scale-[1.02] active:scale-100"
                            >
                                Parolni topish
                            </button>

                            <button
                                type="button"
                                onClick={() => navigate("/login")}
                                className={`w-full flex items-center justify-center gap-2 py-4 rounded-2xl border-2 transition-all hover:scale-[1.02] ${darkMode
                                        ? "border-slate-700 text-gray-300 hover:bg-slate-800/50"
                                        : "border-gray-300 text-gray-700 hover:bg-gray-50"
                                    }`}
                            >
                                <ArrowLeft size={20} />
                                Kirish sahifasiga qaytish
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

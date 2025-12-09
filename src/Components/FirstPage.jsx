import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Moon, Sun, Code2, Globe, ArrowRight } from "lucide-react";
import Logo from "../assets/icons/Devpath__logo.png";

import {
  FaReact, FaNodeJs, FaPython, FaGitAlt, FaDocker, FaFigma,
} from "react-icons/fa";
import {
  SiNextdotjs, SiTailwindcss, SiTypescript, SiFirebase,
  SiSupabase, SiFlutter,
} from "react-icons/si";

function FirstPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.classList.toggle("dark", newMode);
  };

  const icons = [
    { Icon: FaReact, color: "from-cyan-400 to-blue-600" },
    { Icon: SiNextdotjs, color: "from-gray-900 to-black" },
    { Icon: FaNodeJs, color: "from-green-400 to-emerald-600" },
    { Icon: SiTailwindcss, color: "from-sky-400 to-cyan-600" },
    { Icon: FaPython, color: "from-blue-400 to-indigo-600" },
    { Icon: SiTypescript, color: "from-blue-500 to-blue-700" },
    { Icon: FaGitAlt, color: "from-orange-500 to-red-600" },
    { Icon: SiFirebase, color: "from-yellow-400 to-orange-500" },
    { Icon: SiSupabase, color: "from-green-400 to-teal-600" },
    { Icon: SiFlutter, color: "from-blue-400 to-cyan-700" },
    { Icon: FaDocker, color: "from-blue-500 to-cyan-600" },
    { Icon: FaFigma, color: "from-purple-500 to-pink-600" },
  ];

  const generateIcon = (index) => {
    const item = icons[index % icons.length];
    const size = Math.random() > 0.5 ? "w-16 h-16 md:w-20 md:h-20" : "w-20 h-20 md:w-28 md:h-28";

    return (
      <div
        key={index}
        className={`absolute ${size} animate-float-3d opacity-70`}
        style={{
          left: `${Math.random() * 90}%`,
          top: `${Math.random() * 90}%`,
          animationDelay: `${Math.random() * 15}s`,
          animationDuration: `${25 + Math.random() * 30}s`,
        }}
      >
        <div className={`w-full h-full rounded-3xl bg-gradient-to-br ${item.color} p-3 shadow-2xl animate-pulse-slow`}>
          <item.Icon className="w-full h-full text-white drop-shadow-2xl" />
        </div>
      </div>
    );
  };

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        body { font-family: 'Inter', sans-serif; }

        @keyframes float-3d {
          0%, 100% { transform: translateY(0) translateX(0) rotate(0deg) scale(1); }
          25% { transform: translateY(-80px) translateX(60px) rotate(12deg) scale(1.15); }
          50% { transform: translateY(-40px) translateX(-50px) rotate(-10deg) scale(0.9); }
          75% { transform: translateY(-100px) translateX(40px) rotate(15deg) scale(1.1); }
        }
        .animate-float-3d { animation: float-3d linear infinite; }
        .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        @keyframes pulse-slow { 0%, 100% { opacity: 0.5; } 50% { opacity: 0.85; } }

        .animate-fade-up { 
          animation: fadeUp 1s ease-out forwards;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-slide-in-left { animation: slideInLeft 0.8s ease-out forwards; }
        .animate-slide-in-right { animation: slideInRight 0.8s ease-out forwards; }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-60px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(60px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .animate-pulse-glow {
          animation: pulseGlow 3s ease-in-out infinite;
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 20px rgba(34, 211, 238, 0.4); }
          50% { box-shadow: 0 0 40px rgba(34, 211, 238, 0.8); }
        }
      `}</style>

      <div className={`relative min-h-screen overflow-hidden transition-all duration-1000 ${darkMode
        ? "bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950"
        : "bg-gradient-to-br from-sky-50 via-indigo-50 to-white"
        }`}>

        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 30 }).map((_, i) => generateIcon(i))}
        </div>

        <div className={`absolute inset-0 ${darkMode ? "bg-black/50" : "bg-white/60"} pointer-events-none`} />

        <div className={`relative z-30 flex justify-between items-center p-[10px] md:p-7 transition-all duration-1000 ${isLoaded ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0"}`}>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className={`w-12 h-12 rounded-2xl shadow-xl flex items-center justify-center border-2 overflow-hidden transition-all duration-500 ${darkMode ? "border-cyan-400/40 bg-white/10" : "border-blue-300 bg-white"
                }`}>
                <img src={Logo} alt="DevPath" className="w-9 h-9 object-contain" />
              </div>
            </div>
            <div>
              <h1 className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>
                DevPath
              </h1>
              <p className={`text-xs ${darkMode ? "text-cyan-400" : "text-blue-600"}`}>
                Kelajak bugundan
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleDarkMode}
              className={`p-3 rounded-xl backdrop-blur-xl border transition-all hover:scale-110 ${darkMode ? "bg-white/10 border-white/20 text-yellow-400" : "bg-white border-blue-200 text-blue-700"
                }`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <Link
              to="/login"
              className="px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 shadow-lg flex items-center gap-2 transition-all hover:scale-105"
            >
              Kirish <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="relative z-20 text-center px-6 mt-[0px] md:mt-24 max-w-4xl mx-auto">
          <span className={`inline-block px-4 py-2 rounded-full text-xs font-medium mb-8 animate-fade-up ${isLoaded ? "opacity-100" : "opacity-0"}`}
            style={{ animationDelay: "0.3s" }}>
          </span>

          <h1 className={`text-4xl md:text-6xl font-bold leading-tight mb-6 animate-fade-up ${isLoaded ? "opacity-100" : "opacity-0"}`}
            style={{ animationDelay: "0.5s" }}>
            <span className={darkMode ? "text-white" : "text-gray-900"}>
              Kelajakni
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-700">
              DevPath bilan yarating
            </span>
          </h1>

          <p className={`text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-light animate-fade-up ${isLoaded ? "opacity-100" : "opacity-0"}`}
            style={{ animationDelay: "0.8s" }}>
            <span className={darkMode ? "text-gray-300" : " text-gray-600"}>
              25 000+ bitiruvchi • Real loyihalar • 24/7 yordam
            </span>
          </p>
        </div>

        <div className="relative z-20 max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-6 mt-20">
          {/* IT Kurslari */}
          <div className={`group p-8 rounded-3xl border backdrop-blur-xl transition-all duration-700 hover:scale-105 cursor-pointer shadow-xl animate-slide-in-left ${isLoaded ? "opacity-100" : "opacity-0"}`}
            style={{ animationDelay: "1s" }}>
            <div className="flex items-center gap-4 mb-5">
              <div className="p-4 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl">
                <Code2 size={32} className="text-white" />
              </div>
              <h3 className={`text-2xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>
                IT Kurslari
              </h3>
            </div>
            <p className={`text-sm leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-600"} mb-5`}>
              React • Next.js • Python • Mobile • AI va boshqa 40+ yo'nalish
            </p>
            <div className="text-cyan-500 font-medium text-sm flex items-center gap-2">
              Boshlash <ArrowRight className="group-hover:translate-x-3 transition" size={18} />
            </div>
          </div>

          {/* Ingliz tili */}
          <div className={`group p-8 rounded-3xl border backdrop-blur-xl transition-all duration-700 hover:scale-105 cursor-pointer shadow-xl animate-fade-up ${isLoaded ? "opacity-100" : "opacity-0"}`}
            style={{ animationDelay: "1.2s" }}>
            <div className="flex items-center gap-4 mb-5">
              <div className="p-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl">
                <Globe size={32} className="text-white" />
              </div>
              <h3 className={`text-2xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>
                Ingliz tili
              </h3>
            </div>
            <p className={`text-sm leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-600"} mb-5`}>
              IELTS • CEFR • Speaking • Grammar • Business English
            </p>
            <div className="text-green-500 font-medium text-sm flex items-center gap-2">
              Boshlash <ArrowRight className="group-hover:translate-x-3 transition" size={18} />
            </div>
          </div>

          {/* Matematika */}
          <div className={`group p-8 rounded-3xl border backdrop-blur-xl transition-all duration-700 hover:scale-105 cursor-pointer shadow-xl animate-slide-in-right ${isLoaded ? "opacity-100" : "opacity-0"}`}
            style={{ animationDelay: "1.4s" }}>
            <div className="flex items-center gap-4 mb-5">
              <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className={`text-2xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>
                Matematika
              </h3>
            </div>
            <p className={`text-sm leading-relaxed ${darkMode ? "text-gray-300" : "text-gray-600"} mb-5`}>
              Algebra • Geometriya • SAT/ACT tayyorgarlik • Olimpiada
            </p>
            <div className="text-purple-500 font-medium text-sm flex items-center gap-2">
              Boshlash <ArrowRight className="group-hover:translate-x-3 transition" size={18} />
            </div>
          </div>
        </div>

        <div className="relative z-20 text-center mt-24 pb-32">
          <Link
            to="/login"
            className={`inline-flex items-center gap-2 px-6 py-3 text-lg font-semibold rounded-xl 
    bg-gradient-to-r from-cyan-500 to-blue-600 
    hover:from-cyan-600 hover:to-blue-700 
    text-white shadow-xl transition-all hover:scale-105 
    ${isLoaded ? "opacity-100" : "opacity-0"} animate-fade-up`}
            style={{ animationDelay: "1.5s" }}
          >
            HOZIR BOSHLASH
            <ArrowRight size={20} />
          </Link>

          <p
            className={`mt-4 text-xs font-medium animate-fade-up ${isLoaded ? "opacity-100" : "opacity-0"
              }`}
            style={{ animationDelay: "1.8s" }}
          ></p>
        </div>

      </div>
    </>
  );
}

export default FirstPage;
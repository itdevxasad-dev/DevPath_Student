import React, { useState, useEffect } from "react";
import { FiArrowLeft, FiPlayCircle, FiShoppingBag, FiClock, FiCalendar } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

function History() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const purchasedCourses = JSON.parse(localStorage.getItem("myCourses") || "[]");

  const courseColors = {
    1: "#E34F26", 2: "#1572B6", 3: "#3776AB", 4: "#339933", 5: "#42B883",
    6: "#FF61F6", 7: "#F5792A", 8: "#61DAFB", 101: "#F7DF1E", 102: "#F7DF1E", 103: "#339933"
  };

  const courseImages = {
    1: "https://cdn-icons-png.flaticon.com/512/732/732212.png",
    2: "https://cdn-icons-png.flaticon.com/512/732/732190.png",
    3: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png",
    4: "https://cdn.iconscout.com/icon/free/png-256/node-js-1174925.png",
    5: "https://cdn.worldvectorlogo.com/logos/vue-9.svg",
    6: "https://cdn-icons-png.flaticon.com/512/3062/3062634.png",
    7: "https://cdn-icons-png.flaticon.com/512/196/196638.png",
    8: "https://cdn-icons-png.flaticon.com/512/1126/1126012.png",
    101: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png",
    102: "https://cdn.worldvectorlogo.com/logos/javascript-1.svg",
    103: "https://cdn.iconscout.com/icon/free/png-256/node-js-1174925.png"
  };

  if (purchasedCourses.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4 pt-20">
        <div className={`text-center max-w-sm transition-all duration-500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
            <FiShoppingBag className="text-4xl text-gray-400" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-3">Hozircha kurs yo'q</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8">Kurslarimiz bilan tanishing!</p>
          <button onClick={() => navigate("/courses")} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-xl text-lg transition">
            Kurslarni ko'rish
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4 pt-20 md:pt-24">
      <div className="max-w-6xl mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 mb-6 text-base font-medium transition-all hover:-translate-x-1">
          <FiArrowLeft /> Orqaga
        </button>

        <div className="text-center mb-10">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Sotib olingan kurslar</h1>
          <p className="text-lg text-gray-500 dark:text-gray-400">{purchasedCourses.length} ta kurs</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
          {purchasedCourses.map((course, index) => {
            const bgColor = courseColors[course.id] || "#3b82f6";
            const img = courseImages[course.id] || "https://cdn-icons-png.flaticon.com/512/1126/1126012.png";
            const purchaseDate = course.purchasedAt ? new Date(course.purchasedAt).toLocaleDateString("uz-UZ", { month: "short", day: "numeric" }) : "Bugun";

            return (
              <div
                key={course.id || index}
                onClick={() => navigate(`/my-course/${course.id}`)}
                className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden cursor-pointer group transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100 dark:border-gray-700"
                style={{ opacity: isVisible ? 1 : 0, transition: `all 0.4s ease ${index * 60}ms` }}
              >
                <div className="p-4">
                  <div
                    className="rounded-2xl h-32 sm:h-40 flex items-center justify-center relative overflow-hidden"
                    style={{ backgroundColor: bgColor + '20' }}
                  >
                    <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full" style={{ backgroundColor: bgColor + '30' }}></div>
                    <div className="absolute -bottom-4 -left-4 w-14 h-14 rounded-full" style={{ backgroundColor: bgColor + '25' }}></div>
                    <img src={img} className="w-16 h-16 sm:w-20 sm:h-20 object-contain group-hover:scale-110 transition-transform relative z-10" alt={course.title} />
                    <span className="absolute top-3 right-3 w-6 h-6 bg-green-500 text-white text-sm rounded-full flex items-center justify-center z-20 font-bold">✓</span>
                  </div>
                </div>

                <div className="px-4 pb-5">
                  <h3 className="font-bold text-gray-900 dark:text-white text-base sm:text-lg">{course.title}</h3>
                  <p className="text-green-600 text-sm mt-1 font-medium">Sotib olingan</p>

                  <div className="flex gap-4 mt-3 text-xs sm:text-sm text-gray-400">
                    <span className="flex items-center gap-1"><FiCalendar /> {purchaseDate}</span>
                    <span className="flex items-center gap-1"><FiClock /> 30 dars</span>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                    <div>
                      <p className="text-xs text-gray-400">To'langan</p>
                      <p className="text-green-600 font-bold text-sm sm:text-base">{course.price}</p>
                    </div>
                    <button className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-green-500 hover:bg-green-600 text-white flex items-center gap-1.5 transition">
                      <FiPlayCircle /> Boshlash
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default History;
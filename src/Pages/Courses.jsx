import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiClock, FiUsers } from "react-icons/fi";

function Courses() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Barchasi");
  const [purchasedCourses, setPurchasedCourses] = useState([]);

  useEffect(() => {
    setIsVisible(true);
    const bought = JSON.parse(localStorage.getItem("myCourses") || "[]");
    setPurchasedCourses(bought);
  }, []);

  const isPurchased = (courseId) => purchasedCourses.some(c => c.id === courseId);

  const handleCourseClick = (course) => {
    if (isPurchased(course.id)) {
      navigate(`/my-course/${course.id}`);
    } else {
      navigate(`/courses/${course.id}`);
    }
  };

  const categories = ["Barchasi", "Frontend", "Backend", "Full Stack", "Ingliz tili"];

  const allCourses = [
    { id: 1, title: "HTML", desc: "Veb sahifa tuzilmasi", price: "150000", lessons: 25, students: 1240, img: "https://cdn-icons-png.flaticon.com/512/732/732212.png", bgColor: "#E34F26", category: "Frontend" },
    { id: 2, title: "CSS", desc: "Dizayn va animatsiyalar", price: "180000", lessons: 32, students: 980, img: "https://cdn-icons-png.flaticon.com/512/732/732190.png", bgColor: "#1572B6", category: "Frontend" },
    { id: 3, title: "JavaScript", desc: "Dasturlash tili", price: "300000", lessons: 45, students: 2100, img: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png", bgColor: "#F7DF1E", category: "Frontend" },
    { id: 6, title: "Vue JS", desc: "Frontend framework", price: "280000", lessons: 28, students: 650, img: "https://cdn.worldvectorlogo.com/logos/vue-9.svg", bgColor: "#42B883", category: "Frontend" },
    { id: 7, title: "React", desc: "Komponent asosli UI", price: "320000", lessons: 42, students: 1800, img: "https://cdn-icons-png.flaticon.com/512/1126/1126012.png", bgColor: "#61DAFB", category: "Frontend" },
    { id: 9, title: "TypeScript", desc: "Typed JavaScript", price: "280000", lessons: 30, students: 750, img: "https://cdn-icons-png.flaticon.com/512/5968/5968381.png", bgColor: "#3178C6", category: "Frontend" },
    { id: 4, title: "Python", desc: "AI, ML, backend", price: "350000", lessons: 50, students: 2100, img: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png", bgColor: "#3776AB", category: "Backend" },
    { id: 5, title: "Node JS", desc: "Server platforma", price: "300000", lessons: 38, students: 890, img: "https://cdn.iconscout.com/icon/free/png-256/node-js-1174925.png", bgColor: "#339933", category: "Backend" },
    { id: 13, title: "Django", desc: "Python framework", price: "320000", lessons: 35, students: 620, img: "https://cdn.worldvectorlogo.com/logos/django.svg", bgColor: "#092E20", category: "Backend" },
    { id: 17, title: "MERN Stack", desc: "Full stack", price: "500000", lessons: 60, students: 1200, img: "https://cdn-icons-png.flaticon.com/512/1126/1126012.png", bgColor: "#61DAFB", category: "Full Stack" },
    { id: 18, title: "Next.js", desc: "React full stack", price: "400000", lessons: 40, students: 950, img: "https://cdn.worldvectorlogo.com/logos/next-js.svg", bgColor: "#000000", category: "Full Stack" },
    { id: 20, title: "IT English", desc: "Dasturchilar uchun", price: "180000", lessons: 40, students: 890, img: "https://cdn-icons-png.flaticon.com/512/197/197374.png", bgColor: "#012169", category: "Ingliz tili" },
  ];

  const filteredCourses = activeCategory === "Barchasi" ? allCourses : allCourses.filter(c => c.category === activeCategory);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20 md:pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-6xl">

        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 mb-6 text-base font-medium transition-all hover:-translate-x-1">
          <FiArrowLeft /> Orqaga
        </button>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">Kurslarimiz</h1>

        {/* Categories */}
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm sm:text-base font-medium transition-all ${activeCategory === cat
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-blue-400"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <p className="text-gray-500 dark:text-gray-400 mb-4">{filteredCourses.length} ta kurs</p>

        {/* Cards Grid - Same as Home */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
          {filteredCourses.map((c, index) => (
            <div
              key={c.id}
              onClick={() => handleCourseClick(c)}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden cursor-pointer group transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100 dark:border-gray-700"
              style={{ opacity: isVisible ? 1 : 0, transition: `all 0.4s ease ${index * 40}ms` }}
            >
              {/* Colored container */}
              <div className="p-4">
                <div
                  className="rounded-2xl h-32 sm:h-40 flex items-center justify-center relative overflow-hidden"
                  style={{ backgroundColor: c.bgColor + '20' }}
                >
                  <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full" style={{ backgroundColor: c.bgColor + '30' }}></div>
                  <div className="absolute -bottom-4 -left-4 w-14 h-14 rounded-full" style={{ backgroundColor: c.bgColor + '25' }}></div>
                  <img src={c.img} className="w-16 h-16 sm:w-20 sm:h-20 object-contain group-hover:scale-110 transition-transform relative z-10" alt={c.title} />
                  {isPurchased(c.id) && <span className="absolute top-3 right-3 w-6 h-6 bg-green-500 text-white text-sm rounded-full flex items-center justify-center z-20 font-bold">✓</span>}
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-white/80 dark:bg-gray-800/80 text-xs rounded-lg text-gray-600 dark:text-gray-300">{c.category}</span>
                </div>
              </div>

              {/* Content */}
              <div className="px-4 pb-5">
                <h3 className="font-bold text-gray-900 dark:text-white text-base sm:text-lg">{c.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{c.desc}</p>

                <div className="flex gap-4 mt-3 text-xs sm:text-sm text-gray-400">
                  <span className="flex items-center gap-1"><FiClock /> {c.lessons} dars</span>
                  <span className="flex items-center gap-1"><FiUsers /> {c.students}+</span>
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                  <div>
                    <p className="text-xs text-gray-400">Narxi</p>
                    <p className="text-blue-600 font-bold text-sm sm:text-base">{parseInt(c.price).toLocaleString()} so'm</p>
                  </div>
                  <button className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold ${isPurchased(c.id) ? 'bg-green-500 text-white' : 'bg-blue-600 text-white'}`}>
                    {isPurchased(c.id) ? 'Boshlash' : 'Sotib olish'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Courses;

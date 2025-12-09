import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowRight, FiCalendar, FiPlayCircle, FiClock, FiUsers, FiPlay } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function Home() {
  const navigate = useNavigate();
  const [purchasedCourses, setPurchasedCourses] = useState([]);

  const jsSlides = [
    { id: 101, title: "Javascript", price: "300000", desc: "Eng mashhur dasturlash tillaridan biri.", date: "25/06/2026", lessons: "30 ta Video dars", img: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png", bg: "#F3D34A" },
    { id: 102, title: "DOM Manipulation", price: "250000", desc: "Elementlar bilan ishlash va eventlar.", date: "15/04/2026", lessons: "22 ta Video dars", img: "https://cdn.worldvectorlogo.com/logos/javascript-1.svg", bg: "#F3D34A" },
    { id: 103, title: "Node.js Backend", price: "400000", desc: "Server taraf va API yaratish.", date: "10/08/2026", lessons: "40 ta Video dars", img: "https://cdn.iconscout.com/icon/free/png-256/node-js-1174925.png", bg: "#68A063" }
  ];

  const courses = [
    { id: 1, title: "HTML", desc: "Veb sahifa tuzilmasi", price: "150000", lessons: 25, students: 1240, img: "https://cdn-icons-png.flaticon.com/512/732/732212.png", bgColor: "#E34F26" },
    { id: 2, title: "CSS", desc: "Dizayn va animatsiyalar", price: "180000", lessons: 32, students: 980, img: "https://cdn-icons-png.flaticon.com/512/732/732190.png", bgColor: "#1572B6" },
    { id: 3, title: "Python", desc: "AI, ML, backend", price: "350000", lessons: 45, students: 2100, img: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png", bgColor: "#3776AB" },
    { id: 4, title: "Node JS", desc: "Server platforma", price: "300000", lessons: 38, students: 890, img: "https://cdn.iconscout.com/icon/free/png-256/node-js-1174925.png", bgColor: "#339933" },
    { id: 5, title: "Vue JS", desc: "Frontend framework", price: "280000", lessons: 28, students: 650, img: "https://cdn.worldvectorlogo.com/logos/vue-9.svg", bgColor: "#42B883" },
    { id: 6, title: "UI / UX", desc: "Dizayn tamoyillari", price: "250000", lessons: 20, students: 1500, img: "https://cdn-icons-png.flaticon.com/512/3062/3062634.png", bgColor: "#FF61F6" },
    { id: 7, title: "Blender", desc: "3D modellash", price: "400000", lessons: 50, students: 420, img: "https://cdn-icons-png.flaticon.com/512/196/196638.png", bgColor: "#F5792A" },
    { id: 8, title: "React", desc: "Komponent asosli UI", price: "320000", lessons: 42, students: 1800, img: "https://cdn-icons-png.flaticon.com/512/1126/1126012.png", bgColor: "#61DAFB" },
  ];

  const [isVisible, setIsVisible] = useState(false);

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

  return (
    <main className="mt-20 md:mt-24 overflow-hidden bg-gray-50 dark:bg-gray-900 min-h-screen">

      {/* Hero Section */}
      <section className="relative text-center py-20 md:py-28 px-4 overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full opacity-20 dark:opacity-10 blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20 dark:opacity-10 blur-3xl animate-float-delay"></div>
        </div>
        <h1 className={`relative text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          DevPath — ITni oson o'rganing
        </h1>
        <p className={`relative text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mt-5 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          O'zbek tilidagi eng qulay IT kurslar.
        </p>
        <button onClick={() => navigate("/courses")} className={`relative mt-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-xl text-lg transition-all duration-500 delay-500 hover:scale-105 shadow-lg ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          Kurslarni ko'rish
        </button>
      </section>

      <div className="container mx-auto px-4 max-w-6xl py-10">

        {/* Sotib olgan kurslar */}
        {purchasedCourses.length > 0 && (
          <section className="mb-14">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900 dark:text-white">📚 Sotib olgan kurslaringiz</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {purchasedCourses.map((c) => (
                <div key={c.id} onClick={() => navigate(`/my-course/${c.id}`)} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-l-4 border-green-500">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-600 rounded-xl flex items-center justify-center">
                      <FiPlay className="text-white text-2xl" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 dark:text-white text-lg">{c.title}</p>
                      <p className="text-green-600 text-base font-medium">Davom etish →</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Top Kurslar */}
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900 dark:text-white">⭐ Top Kurslar</h2>
        <Swiper modules={[Autoplay, Pagination]} spaceBetween={20} slidesPerView={1} autoplay={{ delay: 4000 }} pagination={{ clickable: true }} loop className="w-full rounded-3xl overflow-hidden shadow-xl mb-14">
          {jsSlides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="bg-white dark:bg-gray-800 grid md:grid-cols-2">
                <div className="flex items-center justify-center p-12 md:p-16 min-h-[220px] md:min-h-[320px]" style={{ background: slide.bg }}>
                  <img src={slide.img} className="w-32 h-32 md:w-48 md:h-48 object-contain" alt={slide.title} />
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <h3 className="text-3xl md:text-4xl font-bold text-blue-700 dark:text-blue-400">{slide.title}</h3>
                  <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 font-semibold px-5 py-2 rounded-xl mt-4 w-fit text-lg">{parseInt(slide.price).toLocaleString()} so'm</span>
                  <p className="text-gray-600 dark:text-gray-300 mt-5 text-lg">{slide.desc}</p>
                  <div className="flex gap-6 text-gray-500 mt-5 text-base">
                    <span className="flex items-center gap-2"><FiCalendar className="text-blue-500" /> {slide.date}</span>
                    <span className="flex items-center gap-2"><FiPlayCircle className="text-blue-500" /> {slide.lessons}</span>
                  </div>
                  <button onClick={() => handleCourseClick({ id: slide.id, title: slide.title, price: slide.price })} className={`mt-8 py-3.5 px-8 rounded-xl font-semibold text-lg transition-all hover:scale-105 w-fit ${isPurchased(slide.id) ? 'bg-green-600 text-white' : 'bg-blue-600 text-white'}`}>
                    {isPurchased(slide.id) ? 'Darsni boshlash' : 'Sotib olish'}
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Barcha kurslar */}
        <div className="flex items-center gap-3 mb-8 cursor-pointer group" onClick={() => navigate("/courses")}>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Barcha kurslar</h2>
          <FiArrowRight className="text-2xl text-gray-500 group-hover:text-blue-600 group-hover:translate-x-2 transition-all" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6 pb-12">
          {courses.map((c, index) => (
            <div
              key={c.id}
              onClick={() => handleCourseClick(c)}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden cursor-pointer group transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100 dark:border-gray-700"
              style={{ opacity: isVisible ? 1 : 0, transition: `all 0.4s ease ${index * 50}ms` }}
            >
              {/* Colored container for image */}
              <div className="p-4">
                <div
                  className="rounded-2xl h-32 sm:h-40 flex items-center justify-center relative overflow-hidden"
                  style={{ backgroundColor: c.bgColor + '20' }}
                >
                  <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full" style={{ backgroundColor: c.bgColor + '30' }}></div>
                  <div className="absolute -bottom-4 -left-4 w-14 h-14 rounded-full" style={{ backgroundColor: c.bgColor + '25' }}></div>
                  <img src={c.img} className="w-16 h-16 sm:w-20 sm:h-20 object-contain group-hover:scale-110 transition-transform relative z-10" alt={c.title} />
                  {isPurchased(c.id) && <span className="absolute top-3 right-3 w-6 h-6 bg-green-500 text-white text-sm rounded-full flex items-center justify-center z-20 font-bold">✓</span>}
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

      <style>{`
        .swiper-pagination-bullet { background: #3b82f6 !important; width: 12px !important; height: 12px !important; }
        .swiper-pagination-bullet-active { width: 28px !important; border-radius: 6px !important; }
        @keyframes float { 0%, 100% { transform: translateY(0) translateX(0); } 50% { transform: translateY(-20px) translateX(10px); } }
        @keyframes float-delay { 0%, 100% { transform: translateY(0) translateX(0); } 50% { transform: translateY(20px) translateX(-10px); } }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delay { animation: float-delay 8s ease-in-out infinite; }
      `}</style>
    </main>
  );
}

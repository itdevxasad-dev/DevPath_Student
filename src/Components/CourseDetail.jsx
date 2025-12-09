
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiUsers, FiPlayCircle, FiClock, FiStar, FiCheck, FiBookOpen } from "react-icons/fi";

const allCourses = [
  { id: 1, title: "HTML", desc: "Veb sahifa tuzilmasi", price: "150000", lessons: 25, students: 1240, img: "https://cdn-icons-png.flaticon.com/512/732/732212.png", bgColor: "#E34F26" },
  { id: 2, title: "CSS", desc: "Dizayn va animatsiyalar", price: "180000", lessons: 32, students: 980, img: "https://cdn-icons-png.flaticon.com/512/732/732190.png", bgColor: "#1572B6" },
  { id: 3, title: "Python", desc: "AI, ML, backend", price: "350000", lessons: 45, students: 2100, img: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png", bgColor: "#3776AB" },
  { id: 4, title: "Node JS", desc: "Server platforma", price: "300000", lessons: 38, students: 890, img: "https://cdn.iconscout.com/icon/free/png-256/node-js-1174925.png", bgColor: "#339933" },
  { id: 5, title: "Vue JS", desc: "Frontend framework", price: "280000", lessons: 28, students: 650, img: "https://cdn.worldvectorlogo.com/logos/vue-9.svg", bgColor: "#42B883" },
  { id: 6, title: "UI / UX", desc: "Dizayn tamoyillari", price: "250000", lessons: 20, students: 1500, img: "https://cdn-icons-png.flaticon.com/512/3062/3062634.png", bgColor: "#FF61F6" },
  { id: 7, title: "Blender", desc: "3D modellash", price: "400000", lessons: 50, students: 420, img: "https://cdn-icons-png.flaticon.com/512/196/196638.png", bgColor: "#F5792A" },
  { id: 8, title: "React", desc: "Komponent asosli UI", price: "320000", lessons: 42, students: 1800, img: "https://cdn-icons-png.flaticon.com/512/1126/1126012.png", bgColor: "#61DAFB" },
  { id: 101, title: "Javascript", desc: "Dasturlash tili", price: "300000", lessons: 30, students: 2500, img: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png", bgColor: "#F7DF1E" },
  { id: 102, title: "DOM Manipulation", desc: "Eventlar va elementlar", price: "250000", lessons: 22, students: 1100, img: "https://cdn.worldvectorlogo.com/logos/javascript-1.svg", bgColor: "#F7DF1E" },
  { id: 103, title: "Node.js Backend", desc: "Server va API", price: "400000", lessons: 40, students: 980, img: "https://cdn.iconscout.com/icon/free/png-256/node-js-1174925.png", bgColor: "#68A063" },
];

const getLearningTopics = (courseId) => {
  const topicsMap = {
    1: [ // HTML
      "HTML teglar va strukturasi",
      "Semantik HTML va dostuplik",
      "Formlar va inputlar bilan ishlash",
      "HTML5 yangi xususiyatlari",
      "SEO-friendly markup yaratish",
      "Real veb-sahifalar loyihalash",
    ],
    2: [ // CSS
      "CSS selektorlar va xususiyatlar",
      "Flexbox va Grid layout",
      "Animatsiyalar va transition effektlar",
      "Responsive dizayn tamoyillari",
      "CSS preprocessorlar (Sass/LESS)",
      "Zamonaviy veb-dizayn yaratish",
    ],
    3: [ // Python
      "Python asoslari va sintaksis",
      "Ma'lumotlar tuzilmasi va algoritmlar",
      "OOP konsepsiyalari",
      "Django/Flask framework",
      "Ma'lumotlar bazasi bilan integratsiya",
      "AI va ML loyihalar yaratish",
    ],
    4: [ // Node JS
      "Node.js asoslari va npm",
      "Express.js framework",
      "REST API yaratish",
      "MongoDB bilan ishlash",
      "Authentication va authorization",
      "Deploy va production",
    ],
    5: [ // Vue JS
      "Vue.js asoslari",
      "Komponentlar va props",
      "Vuex state management",
      "Vue Router",
      "API integratsiya",
      "Production-ready ilovalar",
    ],
    6: [ // UI/UX
      "Dizayn tamoyillari va heuristics",
      "Foydalanuvchi tajribasi (UX) tadqiqoti",
      "Wireframe va prototiplash",
      "Figma va dizayn vositalari",
      "Ranglar va tipografiya",
      "Real loyihalar portfoiliosi",
    ],
    7: [ // Blender
      "3D modellash asoslari",
      "Teksturlash va material",
      "Lighting va rendering",
      "Animatsiya tamoyillari",
      "Particles va simulation",
      "Photorealistic render yaratish",
    ],
    8: [ // React
      "React asoslari va JSX",
      "Hooks va state management",
      "Context API va Redux",
      "React Router",
      "API integratsiya",
      "Production-ready SPA yaratish",
    ],
    9: [ // English
      "Grammatika asoslari",
      "Lug'at boyitish",
      "Listening va Speaking amaliyoti",
      "Reading comprehension",
      "Writing skills",
      "IELTS/CEFR tayyorgarlik",
    ],
    101: [ // Javascript
      "JavaScript asoslari",
      "DOM manipulation",
      "ES6+ xususiyatlari",
      "Asinxron dasturlash",
      "Modern JavaScript tools",
      "Real loyihalar yaratish",
    ],
    102: [ // DOM Manipulation
      "DOM tuzilmasi va navigatsiya",
      "Elementlarni tanlash va o'zgartirish",
      "Event handling",
      "Dynamic content yaratish",
      "Performance optimizatsiya",
      "Interactive veb-sahifalar",
    ],
    103: [ // Node.js Backend
      "Backend arxitekturasi",
      "RESTful API dizayni",
      "Database design",
      "Security best practices",
      "Testing va debugging",
      "Scalable backend tizimlar",
    ],
  };

  return topicsMap[courseId] || [
    "Asosiy tushunchalar va terminology",
    "Amaliy loyihalar bilan mashqlar",
    "Real dunyo misollar",
    "Professional texnikalar",
    "Best practices va optimizatsiya",
    "Portfolio uchun loyihalar",
  ];
};

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [isPurchased, setIsPurchased] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [comment, setComment] = useState("");
  const [userName, setUserName] = useState("");
  const [comments, setComments] = useState([
    { id: 1, user: "Azizbek Rahimov", text: "Juda foydali kurs! Tavsiya qilaman ", time: "3 kun oldin" },
    { id: 2, user: "Malika Karimova", text: "Darslar juda tushunarli tushuntirilgan.", time: "1 hafta oldin" },
    { id: 3, user: "Sardor Aliyev", text: "Eng yaxshi investitsiya! Rahmat ustoz.", time: "2 hafta oldin" },
  ]);

  useEffect(() => {
    const courseId = parseInt(id);
    const found = allCourses.find(c => c.id === courseId);
    setCourse(found);

    const myCourses = JSON.parse(localStorage.getItem("myCourses") || "[]");
    setIsPurchased(myCourses.some(c => c.id === courseId));

    // Get logged-in user's name  
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
    if (currentUser.fullName) {
      setUserName(currentUser.fullName);
    } else if (currentUser.firstName && currentUser.lastName) {
      setUserName(`${currentUser.firstName} ${currentUser.lastName}`);
    }

    setIsVisible(true);
  }, [id]);

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (comment.trim() && userName.trim()) {
      setComments([{ id: Date.now(), user: userName, text: comment, time: "Hozir" }, ...comments]);
      setComment("");
      // Don't clear userName as it's auto-filled from login
    }
  };

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <p className="text-xl text-gray-500">Kurs topilmadi</p>
      </div>
    );
  }

  const handleBuy = () => {
    navigate("/payment", { state: { course: { id: course.id, title: course.title, price: course.price + " so'm" } } });
  };

  return (
    <div className="min-h-screen bg-gray-50 mt-[100px] dark:bg-gray-900 pt-20 md:pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-5xl">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 mb-6 text-base font-medium transition-all hover:-translate-x-1">
          <FiArrowLeft /> Orqaga
        </button>

        <div className={`grid md:grid-cols-2 gap-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

          <div>
            <div className="rounded-3xl overflow-hidden shadow-xl" style={{ backgroundColor: course.bgColor + '20' }}>
              <div className="p-12 flex items-center justify-center min-h-[300px] relative">
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full" style={{ backgroundColor: course.bgColor + '30' }}></div>
                <div className="absolute -bottom-10 -left-10 w-24 h-24 rounded-full" style={{ backgroundColor: course.bgColor + '25' }}></div>
                <img src={course.img} alt={course.title} className="w-32 h-32 md:w-40 md:h-40 object-contain relative z-10" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow">
                <FiUsers className="mx-auto text-blue-500 text-xl mb-1" />
                <p className="font-bold text-gray-900 dark:text-white">{course.students}+</p>
                <p className="text-xs text-gray-500">O'quvchilar</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow">
                <FiPlayCircle className="mx-auto text-green-500 text-xl mb-1" />
                <p className="font-bold text-gray-900 dark:text-white">{course.lessons}</p>
                <p className="text-xs text-gray-500">Darslar</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow">
                <FiClock className="mx-auto text-orange-500 text-xl mb-1" />
                <p className="font-bold text-gray-900 dark:text-white">1.5 soat</p>
                <p className="text-xs text-gray-500">Davomiylik</p>
              </div>
            </div>
          </div>

          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">{course.title}</h1>
            <p className="text-gray-600 dark:text-gray-300 mb-6">{course.desc}</p>

            <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(i => <FiStar key={i} className="text-yellow-400 fill-yellow-400" />)}
              </div>
              <span className="text-gray-500 dark:text-gray-400">(128 baho)</span>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-500">Kurs narxi</p>
                  <p className="text-3xl font-bold text-blue-600">{parseInt(course.price).toLocaleString()} <span className="text-lg">so'm</span></p>
                </div>
                {isPurchased && (
                  <span className="px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-xl font-medium">Sotib olingangan ✓</span>
                )}
              </div>

              {isPurchased ? (
                <button onClick={() => navigate(`/my-course/${course.id}`)} className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-all hover:scale-[1.02] flex items-center justify-center gap-2">
                  <FiPlayCircle className="text-xl" /> Darslarni boshlash
                </button>
              ) : (
                <button onClick={handleBuy} className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all hover:scale-[1.02] flex items-center justify-center gap-2">
                  <FiBookOpen className="text-xl" /> Sotib olish
                </button>
              )}
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Kursda nimalarni o'rganasiz?</h3>
              <div className="space-y-3">
                {getLearningTopics(course.id).map((topic, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <FiCheck className="text-green-600 text-sm" />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300 text-sm">{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <h4 className="font-bold text-gray-900 dark:text-white mb-6 text-lg">O'quvchilar fikrlari ({comments.length})</h4>

          {/* Comment Form - Only for purchased courses */}
          {userName && isPurchased && (
            <form onSubmit={handleCommentSubmit} className="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                  {userName[0]}
                </div>
                <input
                  type="text"
                  value={userName}
                  readOnly
                  className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl text-sm text-gray-900 dark:text-white outline-none cursor-not-allowed"
                  placeholder="Sizning ismingiz"
                />
              </div>
              <div className="flex gap-2 ml-13">
                <input
                  type="text"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Sharh yozing..."
                  className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button type="submit" className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-colors font-medium">
                  Yuborish
                </button>
              </div>
            </form>
          )}

          {/* Info message for non-purchasers */}
          {!isPurchased && (
            <div className="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4 text-center">
                <p className="text-blue-700 dark:text-blue-300 text-sm">
                  Sharh qoldirish uchun kursni sotib oling
                </p>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {comments.map((c) => (
              <div key={c.id} className="flex gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-gray-600 dark:text-gray-300 font-bold flex-shrink-0">
                  {c.user[0]}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-900 dark:text-white text-sm">{c.user}</span>
                    <span className="text-xs text-gray-400">{c.time}</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

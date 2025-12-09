import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiPlayCircle, FiClock, FiPlay, FiCheck, FiSend, FiUser, FiLock } from "react-icons/fi";

const coursesData = {
    1: { title: "HTML", color: "#E34F26", img: "https://cdn-icons-png.flaticon.com/512/732/732212.png" },
    2: { title: "CSS", color: "#1572B6", img: "https://cdn-icons-png.flaticon.com/512/732/732190.png" },
    3: { title: "Python", color: "#3776AB", img: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png" },
    4: { title: "Node JS", color: "#339933", img: "https://cdn.iconscout.com/icon/free/png-256/node-js-1174925.png" },
    5: { title: "Vue JS", color: "#42B883", img: "https://cdn.worldvectorlogo.com/logos/vue-9.svg" },
    6: { title: "UI / UX", color: "#FF61F6", img: "https://cdn-icons-png.flaticon.com/512/3062/3062634.png" },
    7: { title: "Blender", color: "#F5792A", img: "https://cdn-icons-png.flaticon.com/512/196/196638.png" },
    8: { title: "React", color: "#61DAFB", img: "https://cdn-icons-png.flaticon.com/512/1126/1126012.png" },
    101: { title: "Javascript", color: "#F7DF1E", img: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png" },
    102: { title: "DOM", color: "#F7DF1E", img: "https://cdn.worldvectorlogo.com/logos/javascript-1.svg" },
    103: { title: "Node.js Backend", color: "#68A063", img: "https://cdn.iconscout.com/icon/free/png-256/node-js-1174925.png" },
};

const modules = [
    {
        id: 1, title: "Kirish", lessons: [
            { id: 1, title: "Kursga kirish", duration: "5:30", videoId: "pQN-pnXPaVg" },
            { id: 2, title: "O'rnatish", duration: "12:45", videoId: "HD13eq_Pmp8" },
            { id: 3, title: "Birinchi loyiha", duration: "18:20", videoId: "UB1O30fR-EE" },
        ]
    },
    {
        id: 2, title: "Asoslar", lessons: [
            { id: 4, title: "Sintaksis", duration: "15:00", videoId: "PlxWf493en4" },
            { id: 5, title: "Amaliyot", duration: "22:30", videoId: "W6NZfCO5SIk" },
        ]
    },
    {
        id: 3, title: "O'rta", lessons: [
            { id: 6, title: "Murakkab", duration: "20:00", videoId: "1Rs2ND1ryYc" },
            { id: 7, title: "Loyiha", duration: "25:30", videoId: "8aGhZQkoFbQ" },
        ]
    },
    {
        id: 4, title: "Pro", lessons: [
            { id: 8, title: "Texnikalar", duration: "22:00", videoId: "Mus_vwhTCq0" },
            { id: 9, title: "Optimizatsiya", duration: "18:45", videoId: "dGcsHMXbSOA" },
        ]
    },
];

export default function MyCourse() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [activeLesson, setActiveLesson] = useState(modules[0].lessons[0]);
    const [completedLessons, setCompletedLessons] = useState([]);
    const [comment, setComment] = useState("");
    const [userName, setUserName] = useState("");
    const [comments, setComments] = useState([]);

    useEffect(() => {
        const courseId = parseInt(id);
        const courseInfo = coursesData[courseId];
        if (courseInfo) setCourse({ id: courseId, ...courseInfo });

        // Get user name from localStorage
        const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
        if (currentUser.fullName) {
            setUserName(currentUser.fullName);
        } else if (currentUser.firstName && currentUser.lastName) {
            setUserName(`${currentUser.firstName} ${currentUser.lastName}`);
        }
    }, [id]);

    // Get all lessons in flat array
    const allLessons = modules.flatMap(m => m.lessons);

    // Check if lesson is locked (all previous lessons must be completed)
    const isLessonLocked = (lesson) => {
        const lessonIndex = allLessons.findIndex(l => l.id === lesson.id);
        if (lessonIndex === 0) return false; // First lesson is always unlocked
        // Check if all previous lessons are completed
        for (let i = 0; i < lessonIndex; i++) {
            if (!completedLessons.includes(allLessons[i].id)) {
                return true;
            }
        }
        return false;
    };

    const handleLessonClick = (lesson) => {
        if (!isLessonLocked(lesson)) {
            setActiveLesson(lesson);
        }
    };

    const handleComplete = () => {
        // Mark current lesson as completed
        if (!completedLessons.includes(activeLesson.id)) {
            setCompletedLessons([...completedLessons, activeLesson.id]);
        }
        // Find next lesson
        const currentIndex = allLessons.findIndex(l => l.id === activeLesson.id);
        if (currentIndex < allLessons.length - 1) {
            setActiveLesson(allLessons[currentIndex + 1]);
        }
    };

    const handleCommentSubmit = (e) => {
        e.preventDefault();
        if (comment.trim() && userName.trim()) {
            setComments([{ id: Date.now(), user: userName, text: comment, time: "Hozir" }, ...comments]);
            setComment("");
            // Don't clear userName, it's auto-filled from login
        }
    };

    const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0);
    const progress = Math.round((completedLessons.length / totalLessons) * 100);

    if (!course) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
                <p className="text-gray-500">Kurs topilmadi</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 pt-20 md:pt-24 pb-12">
            <div className="container mx-auto px-4 max-w-7xl">

                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 text-base font-medium transition-all hover:-translate-x-1">
                        <FiArrowLeft /> Orqaga
                    </button>
                    <a href="https://t.me/+6r3osDN3dHc2NDUy" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all hover:scale-105">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.692-1.653-1.123-2.678-1.799-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.008-1.252-.241-1.865-.44-.752-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" /></svg>
                        Telegram guruh
                    </a>
                </div>

                <div className="grid lg:grid-cols-3 gap-6">

                    {/* Left Sidebar - Modules */}
                    <div className="lg:col-span-1 order-2 lg:order-1">
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden sticky top-24">
                            {/* Course Header */}
                            <div className="p-4 flex items-center gap-3 border-b border-gray-100 dark:border-gray-700" style={{ background: `linear-gradient(135deg, ${course.color}20, ${course.color}40)` }}>
                                <img src={course.img} alt={course.title} className="w-10 h-10 object-contain" />
                                <div>
                                    <h2 className="font-bold text-gray-900 dark:text-white">{course.title}</h2>
                                    <div className="flex items-center gap-2">
                                        <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 w-20">
                                            <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${progress}%` }}></div>
                                        </div>
                                        <span className="text-xs text-gray-500">{progress}%</span>
                                    </div>
                                </div>
                            </div>

                            {/* Modules List */}
                            <div className="max-h-[60vh] overflow-y-auto">
                                {modules.map((module) => (
                                    <div key={module.id} className="border-b border-gray-100 dark:border-gray-700 last:border-0">
                                        <div className="px-4 py-2 bg-gray-50 dark:bg-gray-700/50">
                                            <span className="text-xs font-medium text-gray-500">{module.id}-Modul: {module.title}</span>
                                        </div>
                                        {module.lessons.map((lesson) => {
                                            const locked = isLessonLocked(lesson);
                                            const completed = completedLessons.includes(lesson.id);
                                            return (
                                                <div
                                                    key={lesson.id}
                                                    onClick={() => handleLessonClick(lesson)}
                                                    className={`flex items-center gap-3 px-4 py-3 transition-all ${locked
                                                        ? 'opacity-50 cursor-not-allowed'
                                                        : 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/30'
                                                        } ${activeLesson.id === lesson.id ? 'bg-blue-50 dark:bg-blue-900/30 border-l-4 border-blue-500' : ''}`}
                                                >
                                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${completed ? 'bg-green-500' : locked ? 'bg-gray-300 dark:bg-gray-600' : 'bg-blue-500'
                                                        }`}>
                                                        {completed ? (
                                                            <FiCheck className="text-white text-xs" />
                                                        ) : locked ? (
                                                            <FiLock className="text-gray-500 dark:text-gray-400 text-xs" />
                                                        ) : (
                                                            <FiPlay className="text-white text-xs" />
                                                        )}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className={`text-sm truncate ${locked
                                                            ? 'text-gray-400 line-through'
                                                            : activeLesson.id === lesson.id
                                                                ? 'text-blue-600 font-medium'
                                                                : 'text-gray-700 dark:text-gray-300'
                                                            }`}>{lesson.title}</p>
                                                    </div>
                                                    <span className="text-xs text-gray-400 flex items-center gap-1">
                                                        {locked ? <FiLock /> : <FiClock />} {lesson.duration}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right - Video & Comments */}
                    <div className="lg:col-span-2 order-1 lg:order-2 space-y-6">

                        {/* Video Player */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                            <div className="aspect-video bg-black">
                                <iframe
                                    className="w-full h-full"
                                    src={`https://www.youtube.com/embed/${activeLesson.videoId}`}
                                    title={activeLesson.title}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div>
                            <div className="p-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">{activeLesson.title}</h3>
                                        <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                                            <span className="flex items-center gap-1"><FiClock /> {activeLesson.duration}</span>
                                            <span className="flex items-center gap-1"><FiPlayCircle /> Video dars</span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={handleComplete}
                                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all hover:scale-105 ${completedLessons.includes(activeLesson.id)
                                            ? 'bg-green-500 text-white'
                                            : 'bg-blue-600 hover:bg-blue-700 text-white'
                                            }`}
                                    >
                                        <FiCheck /> {completedLessons.includes(activeLesson.id) ? 'Tugatildi ✓' : 'Darsni tugatish'}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Comments Section */}
                        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4">
                            <h4 className="font-bold text-gray-900 dark:text-white mb-4">Sharhlar ({comments.length})</h4>

                            {/* Add Comment */}
                            <form onSubmit={handleCommentSubmit} className="mb-6">
                                <div className="flex gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                                        {userName ? userName[0] : <FiUser />}
                                    </div>
                                    <input
                                        type="text"
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value)}
                                        placeholder={`${userName || 'Siz'} sharh yozing...`}
                                        className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                    <button type="submit" className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-colors">
                                        <FiSend />
                                    </button>
                                </div>
                            </form>

                            {/* Comments List */}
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
            </div>
        </div>
    );
}

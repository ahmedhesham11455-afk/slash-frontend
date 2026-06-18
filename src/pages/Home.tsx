import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Star, Users, Sparkles, Rocket, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import heroImage from "../assets/images/hero-student.png";

function Home() {
  const [isDark, setIsDark] = useState(true);
  const [selectedGrade, setSelectedGrade] = useState("الصف الثالث الثانوي");
  const [selectedSubject, setSelectedSubject] = useState("الرياضيات الفضائية");
  const [activeCourseIndex, setActiveCourseIndex] = useState(0);
  const [holdTimer, setHoldTimer] = useState<ReturnType<typeof setTimeout> | null>(null);
  const [currentPackageIndex, setCurrentPackageIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const heroRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const courseImages = [
    "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop",
    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=200&fit=crop",
    "https://images.unsplash.com/photo-1588072432836-f100ac4a6a1d?w=400&h=200&fit=crop",
    "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=200&fit=crop",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop",
    "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=200&fit=crop",
  ];

  const teacherAvatars = [
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
  ];

  const [courses] = useState([
    { id: 1, title: "رحلة في الفضاء التعليمي", grade: "ثالثة ثانوي", date: "يونيو 2025", students: 1250, image: "🚀", img: courseImages[0] },
    { id: 2, title: "اللغة الفرنسية - رحلة النجوم", grade: "الصف الثالث الثانوي", date: "يونيو 2025", students: 980, image: "🌟", img: courseImages[1] },
    { id: 3, title: "الإنجليزية - استكشاف المجرات", grade: "الصف الثالث الثانوي", date: "يونيو 2025", students: 2100, image: "🌍", img: courseImages[2] },
    { id: 4, title: "العربية - لغات الكون", grade: "الصف الثالث الثانوي", date: "يونيو 2025", students: 1850, image: "📖", img: courseImages[3] },
    { id: 5, title: "فيزياء المركبات الفضائية", grade: "ثالثة ثانوي", date: "يونيو 2025", students: 1560, image: "⚡", img: courseImages[4] },
    { id: 6, title: "كيمياء النجوم", grade: "ثانية ثانوي", date: "يونيو 2025", students: 890, image: "🧪", img: courseImages[5] },
  ]);

  // ✅ بيانات الباقات (هتظهر في الصفحة الرئيسية)
  const packagesData = [
    {
      id: 1,
      title: "باقة العلمي علوم",
      description: "باقة شاملة لطلاب علمي علوم تشمل جميع المواد الأساسية",
      price: "999 جنيه",
      oldPrice: "1499 جنيه",
      discount: "33%",
      subjects: 6,
      duration: "6 شهور",
      icon: "🔬",
      image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop",
      features: ["6 مواد دراسية", "فيديوهات تعليمية", "امتحانات وتقييمات", "شهادة معتمدة"]
    },
    {
      id: 2,
      title: "باقة الأدبي",
      description: "باقة شاملة لطلاب الأدبي تشمل جميع المواد الأدبية",
      price: "799 جنيه",
      oldPrice: "1199 جنيه",
      discount: "33%",
      subjects: 4,
      duration: "6 شهور",
      icon: "📖",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=200&fit=crop",
      features: ["4 مواد دراسية", "فيديوهات تعليمية", "امتحانات وتقييمات", "شهادة معتمدة"]
    },
    {
      id: 3,
      title: "باقة الشامل السنوية",
      description: "باقة شاملة لكل المواد ولمدة عام كامل",
      price: "1999 جنيه",
      oldPrice: "2999 جنيه",
      discount: "33%",
      subjects: 12,
      duration: "12 شهر",
      icon: "🌟",
      image: "https://images.unsplash.com/photo-1588072432836-f100ac4a6a1d?w=400&h=200&fit=crop",
      features: ["12 مواد دراسية", "فيديوهات تعليمية", "امتحانات وتقييمات", "شهادة معتمدة", "مراجعات نهائية"]
    },
  ];

  const allSubjects = [
    { name: "الرياضيات الفضائية", grade: "الصف الثالث الثانوي", icon: "📐" },
    { name: "فيزياء الفضاء", grade: "الصف الثالث الثانوي", icon: "⚡" },
    { name: "كيمياء النجوم", grade: "الصف الثالث الثانوي", icon: "🧪" },
    { name: "الأحياء الفضائية", grade: "الصف الثالث الثانوي", icon: "🔬" },
    { name: "اللغة العربية - لغات الكون", grade: "الصف الثالث الثانوي", icon: "📖" },
    { name: "اللغة الإنجليزية - استكشاف المجرات", grade: "الصف الثالث الثانوي", icon: "🇬🇧" },
    { name: "الرياضيات المتقدمة", grade: "الصف الثاني الثانوي", icon: "📐" },
    { name: "الفيزياء الحديثة", grade: "الصف الثاني الثانوي", icon: "⚡" },
    { name: "الكيمياء العضوية", grade: "الصف الثاني الثانوي", icon: "🧪" },
    { name: "الأحياء الجزيئية", grade: "الصف الثاني الثانوي", icon: "🔬" },
    { name: "اللغة العربية", grade: "الصف الأول الثانوي", icon: "📖" },
    { name: "اللغة الإنجليزية", grade: "الصف الأول الثانوي", icon: "🇬🇧" },
  ];

  const filteredSubjects = allSubjects.filter(s => s.grade === selectedGrade);

  const teachers = [
    { id: 1, name: "أ. أحمد محمد", subject: "الرياضيات الفضائية", rating: 4.9, students: 3400, avatar: teacherAvatars[0] },
    { id: 2, name: "أ. ياسمين عبدالله", subject: "فيزياء الفضاء", rating: 4.8, students: 2800, avatar: teacherAvatars[1] },
    { id: 3, name: "أ. محمود حسين", subject: "كيمياء النجوم", rating: 4.9, students: 2500, avatar: teacherAvatars[2] },
    { id: 4, name: "أ. نورهان علي", subject: "الأحياء الفضائية", rating: 4.8, students: 2200, avatar: teacherAvatars[3] },
  ];

  const whySlash = [
    { icon: "🚀", title: "رحلة تعليمية", desc: "نخلي المذاكرة زي رحلة في الفضاء" },
    { icon: "🌌", title: "هدوء وتركيز", desc: "منصة مصممة للمذاكرة في هدوء تام" },
    { icon: "🌟", title: "نجوم التعليم", desc: "نخبة من أفضل مدرسين الثانوية العامة" },
    { icon: "🪐", title: "شهادات معتمدة", desc: "توثيق رسمي لرحلتك التعليمية" },
  ];

  const [stars, setStars] = useState<{ id: number; left: string; top: string; size: string; duration: number }[]>([]);

  useEffect(() => {
    const newStars = [];
    for (let i = 0; i < 60; i++) {
      newStars.push({
        id: i,
        left: Math.random() * 100 + "%",
        top: Math.random() * 100 + "%",
        size: Math.random() * 2 + 1 + "px",
        duration: Math.random() * 3 + 2,
      });
    }
    setStars(newStars);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCourseIndex((prev) => (prev + 1) % courses.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [courses.length]);

  const handleSideCourseClick = (index: number) => {
    if (holdTimer) {
      clearTimeout(holdTimer);
      setHoldTimer(null);
    }
    setActiveCourseIndex(index);
    const timer = setTimeout(() => {
      setActiveCourseIndex((prev) => (prev + 1) % courses.length);
    }, 10000);
    setHoldTimer(timer);
  };

  const handleResetFilter = () => {
    setSelectedGrade("الصف الثالث الثانوي");
    setSelectedSubject("الرياضيات الفضائية");
  };

  const lightModeColors = {
    bg: "bg-gray-800",
    text: "text-gray-100",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-400/30",
    glass: "bg-white/30 backdrop-blur-xl",
    glassHover: "hover:bg-white/40",
    price: "text-purple-600",
  };

  const darkModeColors = {
    bg: "bg-black",
    text: "text-white",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-500/30",
    glass: "bg-purple-500/10 backdrop-blur-xl",
    glassHover: "hover:bg-purple-500/20",
    price: "text-purple-400",
  };

  const colors = isDark ? darkModeColors : lightModeColors;
  const itemsPerView = windowWidth < 640 ? 1 : 3;
  const totalSlides = Math.ceil(packagesData.length / itemsPerView);

  // السكرول الأوتوماتيكي للباقات
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPackageIndex((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(interval);
  }, [totalSlides]);

  return (
    <div className={`relative min-h-screen overflow-x-hidden transition-colors duration-500 ${colors.bg}`}>
      
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{ left: star.left, top: star.top, width: star.size, height: star.size }}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: star.duration, repeat: Infinity }}
          />
        ))}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-purple-900/10 to-transparent">
          <svg viewBox="0 0 1440 200" className="absolute bottom-0 w-full">
            <path d="M0,200 L0,100 Q180,20 360,80 Q540,0 720,60 Q900,20 1080,80 Q1260,0 1440,60 L1440,200 Z" fill="rgba(168,85,247,0.05)" />
          </svg>
        </div>
      </div>

      <Header isDark={isDark} setIsDark={setIsDark} />

      <div className="h-24" />

      {/* HERO */}
      <div ref={heroRef} className="relative overflow-hidden">
        <motion.div style={{ opacity, scale }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-right order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-purple-500/10 border border-purple-500/30 mb-8"
              >
                <Sparkles className="w-5 h-5 text-purple-400" />
                <span className="text-purple-400 text-base">ثانوية عامة بشكل مختلف</span>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-6xl md:text-8xl font-bold mb-8"
              >
                <span className={colors.text}>سلاش</span>
                <span className="text-purple-500">.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className={`text-2xl md:text-3xl ${colors.textSecondary}`}
              >
                منصة فضائية للمذاكرة في هدوء. دروس تفاعلية، سناتر رقمية، وشهادات معتمدة.
              </motion.p>
            </div>
            <div className="relative order-1 lg:order-2 flex justify-center">
              <div className="relative w-full max-w-2xl mx-auto">
                <div className="absolute inset-0 bg-purple-500/20 blur-3xl rounded-full" />
                <div className="absolute inset-0 bg-purple-500/10 blur-2xl rounded-full animate-pulse" />
                <img src={heroImage} alt="طالب" className="relative w-full h-auto max-h-[600px] object-contain" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* كورسات مقترحة */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 sm:mb-12">
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-center sm:text-right ${colors.text}`}>كورسات مقترحة</h2>
          <Link to="/courses">
            <motion.button
              whileHover={{ scale: 1.05, x: -5 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 text-purple-400 hover:shadow-lg hover:shadow-purple-500/20 transition-all text-sm sm:text-base"
            >
              <span className="font-semibold">مشاهدة جميع الكورسات</span>
              <Rocket className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>
          </Link>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCourseIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className={`lg:col-span-2 relative overflow-hidden rounded-2xl border ${colors.border} cursor-pointer`}
              style={{ backgroundImage: `url(${courses[activeCourseIndex]?.img})`, backgroundSize: "cover", backgroundPosition: "center" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/40 to-pink-600/40" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="relative z-10 p-6 sm:p-10 min-h-[300px] sm:min-h-[400px] flex flex-col justify-end">
                <div className="text-6xl sm:text-8xl mb-4 sm:mb-6">{courses[activeCourseIndex]?.image}</div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-3 text-white">{courses[activeCourseIndex]?.title}</h3>
                <p className="text-base sm:text-lg text-white/80">{courses[activeCourseIndex]?.grade} • {courses[activeCourseIndex]?.date} • {courses[activeCourseIndex]?.students} طالب</p>
                <button className="mt-4 sm:mt-6 px-6 sm:px-8 py-2 sm:py-3 rounded-full bg-purple-600 text-white font-semibold text-base sm:text-lg hover:bg-purple-700 transition shadow-lg shadow-purple-500/30 w-fit">
                  الدخول للكورس
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="space-y-4 sm:space-y-5">
            {courses.map((course, index) => {
              if (index === activeCourseIndex) return null;
              return (
                <motion.div
                  key={course.id}
                  className={`p-4 sm:p-5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 hover:border-purple-500" : "bg-gray-700/50 border-purple-400/30 hover:border-purple-400"} transition-all cursor-pointer group`}
                  whileHover={{ x: -5 }}
                  onClick={() => handleSideCourseClick(index)}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="text-3xl sm:text-4xl group-hover:scale-110 transition-transform duration-300">{course.image}</div>
                    <div>
                      <h4 className={`text-base sm:text-lg font-semibold ${isDark ? "text-white group-hover:text-purple-400" : "text-gray-100 group-hover:text-purple-300"}`}>
                        {course.title}
                      </h4>
                      <p className={`text-xs sm:text-sm ${isDark ? "text-gray-400" : "text-gray-300"}`}>{course.grade}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ✅ الباقات المقترحة - سيكشن جديد في الصفحة الرئيسية */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 sm:mb-12">
          <div className="text-center sm:text-right">
            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold ${colors.text}`}>🎁 باقات مجمعة</h2>
            <p className={`text-sm ${colors.textMuted}`}>باقات مميزة من سلاش توفر لك أفضل العروض التعليمية</p>
          </div>
          <Link to="/packages">
            <motion.button
              whileHover={{ scale: 1.05, x: -5 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 text-purple-400 hover:shadow-lg hover:shadow-purple-500/20 transition-all text-sm sm:text-base"
            >
              <span className="font-semibold">مشاهدة جميع الباقات</span>
              <Rocket className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {packagesData.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`group p-5 sm:p-6 rounded-2xl border ${colors.border} ${colors.glass} transition-all hover:border-purple-500 hover:shadow-2xl hover:shadow-purple-500/20`}
            >
              {/* أيقونة الباقة */}
              <div className="flex items-center justify-between mb-3">
                <div className="text-3xl sm:text-4xl">{pkg.icon}</div>
                <span className={`text-xs px-2 sm:px-3 py-1 rounded-full ${isDark ? "bg-purple-500/20 text-purple-400" : "bg-purple-200 text-purple-700"}`}>
                  خصم {pkg.discount}
                </span>
              </div>

              <h3 className={`text-lg sm:text-xl font-bold mb-1 ${colors.text}`}>{pkg.title}</h3>
              <p className={`text-xs sm:text-sm ${colors.textMuted} mb-3 line-clamp-2`}>{pkg.description}</p>

              {/* المميزات */}
              <div className="flex flex-wrap gap-1 sm:gap-2 mb-3">
                {pkg.features.slice(0, 3).map((feature, i) => (
                  <span key={i} className={`text-[10px] sm:text-xs px-2 py-0.5 rounded-full ${isDark ? "bg-purple-500/10 text-purple-300" : "bg-purple-100 text-purple-600"}`}>
                    ✓ {feature}
                  </span>
                ))}
              </div>

              {/* التفاصيل */}
              <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm mb-3">
                <span className={colors.textMuted}>📚 {pkg.subjects} مواد</span>
                <span className={colors.textMuted}>⏱️ {pkg.duration}</span>
              </div>

              {/* السعر */}
              <div className="flex items-end gap-2 mb-4">
                <span className={`text-xl sm:text-2xl font-bold ${colors.price}`}>{pkg.price}</span>
                <span className={`text-xs sm:text-sm ${colors.textMuted} line-through`}>{pkg.oldPrice}</span>
              </div>

              {/* زر */}
              <Link to={`/checkout?package=${pkg.id}`}>
                <button className="w-full py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm sm:text-base font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30">
                  اشترك الآن 🚀
                </button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* جميع الكورسات */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-40">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 ${colors.text}`}>جميع الكورسات</h2>
          <p className={`text-sm sm:text-base lg:text-lg ${colors.textSecondary}`}>اكتشف كل الكورسات المتاحة على منصة سلاش</p>
          <Link to="/courses">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-purple-600 text-white font-semibold shadow-lg shadow-purple-500/30 hover:bg-purple-700 transition-all mx-auto text-sm sm:text-base"
            >
              <span>مشاهدة جميع الكورسات</span>
              <Rocket className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>
          </Link>
        </div>

        <div className="flex flex-wrap gap-2 sm:gap-4 justify-center mb-8 sm:mb-10">
          <select className={`p-2 sm:p-3 rounded-xl border text-sm sm:text-base ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"}`}>
            <option>كل المدرسين</option>
            <option>أ. أحمد محمد</option>
            <option>أ. ياسمين عبدالله</option>
            <option>أ. محمود حسين</option>
            <option>أ. نورهان علي</option>
          </select>
          <select className={`p-2 sm:p-3 rounded-xl border text-sm sm:text-base ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"}`}>
            <option>كل الصفوف</option>
            <option>الصف الأول الثانوي</option>
            <option>الصف الثاني الثانوي</option>
            <option>الصف الثالث الثانوي</option>
          </select>
          <select className={`p-2 sm:p-3 rounded-xl border text-sm sm:text-base ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"}`}>
            <option>كل المواد</option>
            <option>الرياضيات</option>
            <option>الفيزياء</option>
            <option>الكيمياء</option>
            <option>الأحياء</option>
          </select>
          <button className="px-3 sm:px-6 py-2 sm:py-3 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition text-sm sm:text-base">
            بحث
          </button>
          <button className="px-3 sm:px-6 py-2 sm:py-3 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-500/20 transition text-sm sm:text-base">
            مسح الكل
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {courses.map((course) => (
            <div key={course.id} className={`p-4 sm:p-6 rounded-2xl border transition-all hover:-translate-y-2 ${isDark ? "bg-gray-900/50 border-purple-500/30 hover:border-purple-500" : "bg-white/50 border-gray-200 hover:border-purple-300"}`}>
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">{course.image}</div>
              <h3 className={`text-base sm:text-xl font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>{course.title}</h3>
              <p className={`text-xs sm:text-sm mb-2 sm:mb-3 ${isDark ? "text-gray-400" : "text-gray-500"}`}>{course.grade} • {course.date}</p>
              <div className="flex items-center justify-between">
                <span className={`text-xs sm:text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>{course.students} طالب</span>
                <button className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-purple-600 text-white text-xs sm:text-sm font-semibold hover:bg-purple-700 transition">
                  الدخول
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* المواد الدراسية */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-40">
        <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-8 sm:mb-12 ${colors.text}`}>المواد الدراسية</h2>
        <div className="flex flex-wrap gap-2 sm:gap-5 justify-center mb-8 sm:mb-10">
          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className={`p-2 sm:p-4 rounded-xl border text-sm sm:text-base ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"} focus:border-purple-500 focus:outline-none transition-all`}
          >
            <option>الصف الأول الثانوي</option>
            <option>الصف الثاني الثانوي</option>
            <option>الصف الثالث الثانوي</option>
          </select>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className={`p-2 sm:p-4 rounded-xl border text-sm sm:text-base ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"} focus:border-purple-500 focus:outline-none transition-all`}
          >
            <option>الرياضيات الفضائية</option>
            <option>فيزياء الفضاء</option>
            <option>كيمياء النجوم</option>
            <option>الأحياء الفضائية</option>
            <option>اللغة العربية - لغات الكون</option>
            <option>اللغة الإنجليزية - استكشاف المجرات</option>
          </select>
          <button
            onClick={handleResetFilter}
            className="px-3 sm:px-6 py-2 sm:py-4 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-500/20 transition text-sm sm:text-base font-medium"
          >
            مسح الفلتر
          </button>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedGrade}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6"
          >
            {filteredSubjects.length > 0 ? (
              filteredSubjects.map((subject, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className={`p-4 sm:p-6 rounded-xl border text-center transition-all cursor-pointer hover:scale-105 ${isDark ? "bg-gray-900/50 border-purple-500/30 hover:border-purple-500" : "bg-gray-700/50 border-purple-400/30 hover:border-purple-400"}`}
                >
                  <div className="text-3xl sm:text-5xl mb-2 sm:mb-3">{subject.icon}</div>
                  <h4 className={`text-sm sm:text-lg font-semibold ${isDark ? "text-white" : "text-gray-100"}`}>{subject.name}</h4>
                </motion.div>
              ))
            ) : (
              <div className="col-span-4 text-center text-gray-400 text-base sm:text-lg py-8 sm:py-12">لا توجد مواد لهذا الصف الدراسي</div>
            )}
          </motion.div>
        </AnimatePresence>
        <div className="text-center mt-8 sm:mt-10">
          <Link to="/subjects">
            <motion.button
              whileHover={{ scale: 1.05, x: -5 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 text-purple-400 hover:shadow-lg hover:shadow-purple-500/20 transition-all mx-auto text-sm sm:text-base"
            >
              <span className="font-semibold">مشاهدة المزيد من المواد</span>
              <Rocket className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>
          </Link>
        </div>
      </div>

      {/* ليه سلاش */}
      <div className="relative py-16 sm:py-24 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-16 items-center">
            <div className="text-right">
              <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 ${colors.text}`}>ليه سلاش؟</h2>
              <p className={`text-base sm:text-lg lg:text-xl ${isDark ? "text-gray-400" : "text-gray-300"}`}>
                في سلاش، إحنا عارفين إن المذاكرة في الفضاء هدوء وتركيز. عشان كده وفرنالك تجربة تعليمية مختلفة وسهلة تخليك تتفوق بدون تعقيد!
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {whySlash.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-6 sm:p-8 rounded-2xl transition-all ${isDark ? "bg-purple-500/10 border border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/20" : "bg-purple-400/10 border border-purple-400/30 hover:shadow-lg hover:shadow-purple-400/20"}`}
                >
                  <div className="text-5xl sm:text-6xl mb-3 sm:mb-4">{item.icon}</div>
                  <h3 className={`text-lg sm:text-2xl font-bold mb-2 sm:mb-3 ${colors.text}`}>{item.title}</h3>
                  <p className={`text-sm sm:text-base ${isDark ? "text-gray-400" : "text-gray-300"}`}>{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* المدرسين */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-40">
        <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-8 sm:mb-12 ${colors.text}`}>مدرسين محترفين</h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {teachers.map((teacher) => (
            <motion.div
              key={teacher.id}
              whileHover={{ y: -8 }}
              className={`p-4 sm:p-8 rounded-2xl text-center transition-all ${isDark ? "bg-gray-900/50 border border-purple-500/30 hover:border-purple-500" : "bg-gray-700/50 border border-purple-400/30 hover:border-purple-400"}`}
            >
              <div className="relative w-20 h-20 sm:w-32 sm:h-32 mx-auto mb-3 sm:mb-4">
                <img src={teacher.avatar} alt={teacher.name} className="w-full h-full rounded-full object-cover border-2 border-purple-500/30" />
                <div className="absolute -inset-1 rounded-full border-2 border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.2)]" />
              </div>
              <h3 className={`text-base sm:text-2xl font-bold mb-1 sm:mb-2 ${colors.text}`}>{teacher.name}</h3>
              <p className="text-purple-400 text-sm sm:text-lg">{teacher.subject}</p>
              <div className="flex items-center justify-center gap-3 sm:gap-6 mt-2 sm:mt-4">
                <div className="flex items-center gap-1 sm:gap-2">
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 fill-yellow-500" />
                  <span className={`text-xs sm:text-base ${isDark ? "text-gray-400" : "text-gray-300"}`}>{teacher.rating}</span>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
                  <span className={`text-xs sm:text-base ${isDark ? "text-gray-400" : "text-gray-300"}`}>{teacher.students}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8 sm:mt-10">
          <Link to="/teachers">
            <motion.button
              whileHover={{ scale: 1.05, x: -5 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 text-purple-400 hover:shadow-lg hover:shadow-purple-500/20 transition-all mx-auto text-sm sm:text-base"
            >
              <span className="font-semibold">مشاهدة المزيد من الخبراء</span>
              <Rocket className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>
          </Link>
        </div>
      </div>

      <Footer isDark={isDark} />
    </div>
  );
}

export default Home;
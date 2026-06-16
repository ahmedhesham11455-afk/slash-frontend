import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Star, Calendar, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

const courseImages = [
  "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1588072432836-f100ac4a6a1d?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop",
];

function Courses() {
  const [isDark, setIsDark] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("كل الصفوف");
  const [selectedSubject, setSelectedSubject] = useState("كل المواد");
  const [selectedTeacher, setSelectedTeacher] = useState("كل المدرسين");

  const allCourses = [
    {
      id: 1,
      title: "رحلة في الفضاء التعليمي",
      grade: "ثالثة ثانوي",
      subject: "الرياضيات",
      teacher: "مستر أحمد محمد",
      rating: 4.9,
      students: 1250,
      price: "199 جنيه",
      img: courseImages[0],
      startDate: "01/06/2025",
      endDate: "30/06/2025",
      description: "رحلة تعليمية ممتعة في عالم الرياضيات مع أفضل المدرسين"
    },
    {
      id: 2,
      title: "اللغة الفرنسية - رحلة النجوم",
      grade: "الصف الثالث الثانوي",
      subject: "اللغة الفرنسية",
      teacher: "مستر ياسمين عبدالله",
      rating: 4.8,
      students: 980,
      price: "199 جنيه",
      img: courseImages[1],
      startDate: "05/06/2025",
      endDate: "25/06/2025",
      description: "تعلم اللغة الفرنسية بطريقة ممتعة وسهلة"
    },
    {
      id: 3,
      title: "الإنجليزية - استكشاف المجرات",
      grade: "الصف الثالث الثانوي",
      subject: "اللغة الإنجليزية",
      teacher: "مستر محمود حسين",
      rating: 4.9,
      students: 2100,
      price: "199 جنيه",
      img: courseImages[2],
      startDate: "10/06/2025",
      endDate: "28/06/2025",
      description: "رحلة استكشافية في اللغة الإنجليزية"
    },
    {
      id: 4,
      title: "العربية - لغات الكون",
      grade: "الصف الثالث الثانوي",
      subject: "اللغة العربية",
      teacher: "مستر نورهان علي",
      rating: 4.8,
      students: 1850,
      price: "149 جنيه",
      img: courseImages[3],
      startDate: "02/06/2025",
      endDate: "29/06/2025",
      description: "إتقان اللغة العربية بسهولة ويسر"
    },
    {
      id: 5,
      title: "فيزياء المركبات الفضائية",
      grade: "ثالثة ثانوي",
      subject: "الفيزياء",
      teacher: "مستر خالد إبراهيم",
      rating: 4.9,
      students: 1560,
      price: "199 جنيه",
      img: courseImages[4],
      startDate: "08/06/2025",
      endDate: "27/06/2025",
      description: "فيزياء ممتعة مع تطبيقات عملية"
    },
    {
      id: 6,
      title: "كيمياء النجوم",
      grade: "ثانية ثانوي",
      subject: "الكيمياء",
      teacher: "مستر سارة محمود",
      rating: 4.8,
      students: 890,
      price: "149 جنيه",
      img: courseImages[5],
      startDate: "03/06/2025",
      endDate: "26/06/2025",
      description: "استكشاف عالم الكيمياء المثير"
    },
  ];

  const filteredCourses = allCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.teacher.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = selectedGrade === "كل الصفوف" || course.grade === selectedGrade;
    const matchesSubject = selectedSubject === "كل المواد" || course.subject === selectedSubject;
    const matchesTeacher = selectedTeacher === "كل المدرسين" || course.teacher === selectedTeacher;
    return matchesSearch && matchesGrade && matchesSubject && matchesTeacher;
  });

  const lightModeColors = {
    bg: "bg-gray-800",
    text: "text-gray-100",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-400/30",
    glass: "bg-white/30 backdrop-blur-xl",
    glassHover: "hover:bg-white/40",
    price: "text-purple-600",
    cardBg: "bg-white/95",
    badgeBg: "bg-gray-100",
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
    cardBg: "bg-slate-950/95",
    badgeBg: "bg-slate-800",
  };

  const colors = isDark ? darkModeColors : lightModeColors;

  return (
    <div className={`relative min-h-screen overflow-x-hidden transition-colors duration-500 ${colors.bg}`}>

      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/5 to-transparent" />
      </div>

      <Header isDark={isDark} setIsDark={setIsDark} />

      <div className="h-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className={`text-4xl md:text-5xl font-bold mb-3 ${colors.text}`}>جميع الكورسات</h1>
          <p className={`text-lg ${colors.textSecondary}`}>اكتشف كل الكورسات المتاحة على منصة سلاش</p>
        </div>

        <div className="flex flex-wrap gap-4 mb-8">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <Search className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
              <input
                type="text"
                placeholder="ابحث عن كورس..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full p-3.5 pr-12 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
              />
            </div>
          </div>

          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className={`p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"} focus:border-purple-500 focus:outline-none transition-all`}
          >
            <option>كل الصفوف</option>
            <option>الصف الأول الثانوي</option>
            <option>الصف الثاني الثانوي</option>
            <option>الصف الثالث الثانوي</option>
          </select>

          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className={`p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"} focus:border-purple-500 focus:outline-none transition-all`}
          >
            <option>كل المواد</option>
            <option>الرياضيات</option>
            <option>الفيزياء</option>
            <option>الكيمياء</option>
            <option>الأحياء</option>
            <option>اللغة العربية</option>
            <option>اللغة الإنجليزية</option>
          </select>

          <select
            value={selectedTeacher}
            onChange={(e) => setSelectedTeacher(e.target.value)}
            className={`p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"} focus:border-purple-500 focus:outline-none transition-all`}
          >
            <option>كل المدرسين</option>
            <option>مستر أحمد محمد</option>
            <option>مستر ياسمين عبدالله</option>
            <option>مستر محمود حسين</option>
            <option>مستر نورهان علي</option>
            <option>مستر خالد إبراهيم</option>
          </select>

          <button className="px-6 py-3.5 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition">
            بحث
          </button>
          <button
            onClick={() => {
              setSearchTerm("");
              setSelectedGrade("كل الصفوف");
              setSelectedSubject("كل المواد");
              setSelectedTeacher("كل المدرسين");
            }}
            className="px-6 py-3.5 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-500/20 transition"
          >
            مسح الكل
          </button>
        </div>

        <div className={`text-sm mb-6 ${colors.textSecondary}`}>
          عرض {filteredCourses.length} كورس
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="relative pb-10 group"
            >

              {/* المستوى 1: شريط اسم المدرس (Floating Badge) */}
              <div className="absolute left-1/2 -translate-x-1/2 top-4 z-30">
                <div className={`
                  px-6
                  py-3
                  rounded-2xl
                  ${colors.cardBg}
                  border
                  border-purple-400/30
                  backdrop-blur-xl
                  shadow-xl
                  shadow-purple-500/10
                `}>
                  <p className={`text-purple-400 font-bold whitespace-nowrap ${isDark ? "text-purple-400" : "text-purple-600"}`}>
                    {course.teacher}
                  </p>
                </div>
              </div>

              {/* المستوى 2: غلاف الكورس (Cover Banner) */}
              <div className={`
                relative
                overflow-hidden
                rounded-[32px]
                border
                ${colors.border}
              `}>
                <img
                  src={course.img}
                  alt={course.title}
                  className={`
                    w-full
                    h-[280px]
                    object-cover
                    transition-all
                    duration-500
                    group-hover:scale-105
                  `}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                {/* المادة */}
                <div className="absolute bottom-24 right-5 px-4 py-2 rounded-full bg-purple-500/20 backdrop-blur-lg">
                  <span className={`text-sm font-semibold ${isDark ? "text-purple-300" : "text-purple-300"}`}>
                    {course.subject}
                  </span>
                </div>

                {/* التقييم */}
                <div className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-lg flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-white text-sm font-medium">{course.rating}</span>
                </div>
              </div>

              {/* المستوى 3: بطاقة المعلومات العائمة (Floating Details Card) */}
              <div
                className={`
                  relative
                  z-20
                  mx-5
                  -mt-16
                  rounded-[28px]
                  ${colors.cardBg}
                  border
                  ${colors.border}
                  backdrop-blur-xl
                  p-6
                  shadow-2xl
                  shadow-black/40
                `}
              >
                <h3 className={`
                  ${colors.text}
                  text-xl
                  font-bold
                  mb-3
                  line-clamp-1
                `}>
                  {course.title}
                </h3>

                <p className={`
                  ${colors.textMuted}
                  text-sm
                  mb-5
                  line-clamp-2
                `}>
                  {course.description}
                </p>

                <div className={`
                  flex
                  items-center
                  justify-between
                  text-xs
                  ${colors.textMuted}
                  mb-5
                `}>
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className={isDark ? "text-purple-400" : "text-purple-600"} />
                    <span>{course.startDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} className={isDark ? "text-purple-400" : "text-purple-600"} />
                    <span>{course.endDate}</span>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                  <span className={`text-2xl font-extrabold ${colors.price}`}>
                    {course.price}
                  </span>
                  <Link to={`/course/${course.id}`}>
                    <button
                      className={`
                        px-5
                        py-3
                        rounded-xl
                        bg-purple-600
                        text-white
                        font-bold
                        hover:bg-purple-500
                        transition-all
                        shadow-lg
                        shadow-purple-500/30
                      `}
                    >
                      اشترك الآن
                    </button>
                  </Link>
                </div>

                <Link to={`/course/${course.id}`}>
                  <div className="mt-3 text-right hover:text-purple-400 transition-colors">
                    <span className={`text-sm ${colors.textMuted} hover:text-purple-400 transition-colors`}>
                      عرض كل التفاصيل →
                    </span>
                  </div>
                </Link>
              </div>

            </motion.div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className={`text-center py-16 ${colors.textSecondary}`}>
            <p className="text-2xl mb-4">🔍</p>
            <p className="text-lg">لا توجد كورسات تطابق بحثك</p>
          </div>
        )}
      </div>

      <Footer isDark={isDark} />
    </div>
  );
}

export default Courses;
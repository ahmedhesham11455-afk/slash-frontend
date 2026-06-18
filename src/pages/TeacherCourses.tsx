import { useState } from "react";
import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import { Search, Star, Users, ArrowRight } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function TeacherCourses() {
  const { teacherId } = useParams();
  const [isDark, setIsDark] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ بيانات المدرسين والكورسات
  const teachersData = [
    {
      id: 1,
      name: "أ. أحمد محمد",
      subject: "الرياضيات",
      rating: 4.9,
      students: 3400,
      image: "👨‍🏫",
      courses: [
        { id: 1, title: "رحلة في الفضاء التعليمي", subject: "الرياضيات", price: "199 جنيه", students: 1250, rating: 4.9, image: "🚀" },
        { id: 2, title: "تأسيس رياضيات", subject: "الرياضيات", price: "مجاني", students: 2100, rating: 4.7, image: "📐" },
        { id: 3, title: "الرياضيات المتقدمة", subject: "الرياضيات", price: "149 جنيه", students: 980, rating: 4.8, image: "📊" },
      ]
    },
    {
      id: 2,
      name: "أ. ياسمين عبدالله",
      subject: "الفيزياء",
      rating: 4.8,
      students: 2800,
      image: "👩‍🏫",
      courses: [
        { id: 4, title: "فيزياء المركبات الفضائية", subject: "الفيزياء", price: "199 جنيه", students: 1560, rating: 4.9, image: "🚀" },
        { id: 5, title: "الفيزياء الحديثة", subject: "الفيزياء", price: "149 جنيه", students: 1320, rating: 4.8, image: "⚛️" },
      ]
    },
    {
      id: 3,
      name: "أ. محمود حسين",
      subject: "الكيمياء",
      rating: 4.9,
      students: 2500,
      image: "👨‍🏫",
      courses: [
        { id: 6, title: "كيمياء النجوم", subject: "الكيمياء", price: "149 جنيه", students: 890, rating: 4.8, image: "🧪" },
        { id: 7, title: "الكيمياء العضوية", subject: "الكيمياء", price: "199 جنيه", students: 760, rating: 4.7, image: "🔬" },
      ]
    },
  ];

  // ✅ البحث عن المدرس
  const teacher = teachersData.find(t => t.id === Number(teacherId));
  
  // ✅ لو المدرس مش موجود
  if (!teacher) {
    return (
      <div className={`min-h-screen ${isDark ? "bg-black" : "bg-gray-50"} flex items-center justify-center`}>
        <div className="text-center">
          <h1 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>المدرس غير موجود</h1>
          <Link to="/teachers">
            <button className="mt-4 px-6 py-2 rounded-xl bg-purple-600 text-white hover:bg-purple-700 transition">
              العودة للمدرسين
            </button>
          </Link>
        </div>
      </div>
    );
  }

  // ✅ فلترة الكورسات
  const filteredCourses = teacher.courses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const lightModeColors = {
    bg: "bg-gray-800",
    text: "text-gray-100",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-400/30",
    glass: "bg-white/30 backdrop-blur-xl",
    cardBg: "bg-white/95",
  };

  const darkModeColors = {
    bg: "bg-black",
    text: "text-white",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-500/30",
    glass: "bg-purple-500/10 backdrop-blur-xl",
    cardBg: "bg-slate-950/95",
  };

  const colors = isDark ? darkModeColors : lightModeColors;

  return (
    <div className={`relative min-h-screen overflow-x-hidden transition-colors duration-500 ${colors.bg}`}>
      
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/5 to-transparent" />
      </div>

      <Header isDark={isDark} setIsDark={setIsDark} />

      <div className="h-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-2xl border ${colors.border} ${colors.glass} p-6 sm:p-8`}
        >
          {/* العودة للمدرسين */}
          <Link to="/teachers">
            <button className={`flex items-center gap-2 text-sm ${colors.textMuted} hover:text-purple-400 transition-colors mb-4`}>
              <ArrowRight className="w-4 h-4" />
              <span>العودة للمدرسين</span>
            </button>
          </Link>

          {/* رأس المدرس */}
          <div className="flex items-center gap-4 mb-6">
            <div className="text-6xl">{teacher.image}</div>
            <div>
              <h1 className={`text-3xl font-bold ${colors.text}`}>{teacher.name}</h1>
              <p className={`text-sm ${colors.textMuted}`}>{teacher.subject}</p>
              <div className="flex items-center gap-4 mt-1">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className={colors.text}>{teacher.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4 text-purple-400" />
                  <span className={colors.textMuted}>{teacher.students} طالب</span>
                </div>
              </div>
            </div>
          </div>

          {/* البحث */}
          <div className="flex flex-wrap gap-4 mb-6">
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
          </div>

          <div className={`text-sm mb-4 ${colors.textMuted}`}>
            عرض {filteredCourses.length} كورس
          </div>

          {/* ✅ الكورسات */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredCourses.map((course) => (
              <div key={course.id} className={`p-5 rounded-xl border ${colors.border} ${colors.glass} transition-all hover:border-purple-500`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-4xl">{course.image}</div>
                  <div>
                    <h3 className={`text-lg font-bold ${colors.text}`}>{course.title}</h3>
                    <p className={`text-sm ${colors.textMuted}`}>{course.subject}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 mb-3 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className={colors.text}>{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-purple-400" />
                    <span className={colors.textMuted}>{course.students}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-lg font-bold ${colors.price}`}>{course.price}</span>
                  <Link to={`/course/${course.id}`}>
                    <button className="px-4 py-2 rounded-xl bg-purple-600 text-white text-sm font-semibold hover:bg-purple-700 transition">
                      الدخول
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className={`text-center py-12 ${colors.textMuted}`}>
              <p className="text-lg">لا توجد كورسات تطابق بحثك</p>
            </div>
          )}
        </motion.div>
      </div>

      <Footer isDark={isDark} />
    </div>
  );
}

export default TeacherCourses;
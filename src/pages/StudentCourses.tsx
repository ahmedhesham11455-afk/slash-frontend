import { useState } from "react";
import { motion } from "framer-motion";
import { 
  BookOpen, Clock, Star, ChevronLeft, 
  CheckCircle, Play, FileText, Award,
  Calendar, TrendingUp, BarChart
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function StudentCourses() {
  const [isDark, setIsDark] = useState(true);
  const [activeFilter, setActiveFilter] = useState("الكل");

  // بيانات الكورسات المسجل فيها الطالب
  const enrolledCourses = [
    {
      id: 1,
      title: "المراجعة النهائية في الفيزياء",
      teacher: "أ. أحمد محمد",
      progress: 75,
      lessons: 12,
      completedLessons: 9,
      image: "📘",
      rating: 4.9,
      students: 1250,
      price: "199 جنيه",
      status: "متقدم",
      lastAccess: "15/06/2025",
      nextLesson: "الدرس 10: الكهرباء الساكنة",
      color: "from-purple-500/20 to-pink-500/20",
      borderColor: "border-purple-500/30",
    },
    {
      id: 2,
      title: "اللغة الفرنسية - المستوى المتقدم",
      teacher: "أ. ياسمين عبدالله",
      progress: 45,
      lessons: 10,
      completedLessons: 4,
      image: "🇫🇷",
      rating: 4.8,
      students: 980,
      price: "199 جنيه",
      status: "متقدم",
      lastAccess: "12/06/2025",
      nextLesson: "الدرس 5: قواعد الزمن الماضي",
      color: "from-blue-500/20 to-cyan-500/20",
      borderColor: "border-blue-500/30",
    },
    {
      id: 3,
      title: "الإنجليزية - استكشاف المجرات",
      teacher: "أ. محمود حسين",
      progress: 20,
      lessons: 8,
      completedLessons: 2,
      image: "🇬🇧",
      rating: 4.9,
      students: 2100,
      price: "199 جنيه",
      status: "مبتدئ",
      lastAccess: "10/06/2025",
      nextLesson: "الدرس 3: المفردات الأساسية",
      color: "from-green-500/20 to-emerald-500/20",
      borderColor: "border-green-500/30",
    },
    {
      id: 4,
      title: "العربية - لغات الكون",
      teacher: "أ. نورهان علي",
      progress: 90,
      lessons: 6,
      completedLessons: 5,
      image: "📖",
      rating: 4.8,
      students: 1850,
      price: "149 جنيه",
      status: "متقدم",
      lastAccess: "14/06/2025",
      nextLesson: "الدرس 6: البلاغة والنصوص",
      color: "from-orange-500/20 to-red-500/20",
      borderColor: "border-orange-500/30",
    },
  ];

  const filteredCourses = activeFilter === "الكل" 
    ? enrolledCourses 
    : enrolledCourses.filter(c => c.status === activeFilter);

  const lightModeColors = {
    bg: "bg-gray-800",
    text: "text-gray-100",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-400/30",
    glass: "bg-white/30 backdrop-blur-xl",
    cardBg: "bg-white/95",
    progressBg: "bg-gray-300",
  };

  const darkModeColors = {
    bg: "bg-black",
    text: "text-white",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-500/30",
    glass: "bg-purple-500/10 backdrop-blur-xl",
    cardBg: "bg-slate-950/95",
    progressBg: "bg-gray-700",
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
          {/* العنوان */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="text-right">
              <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>📚 كورساتي</h1>
              <p className={`text-sm ${colors.textMuted}`}>جميع الكورسات التي اشتركت فيها</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-sm ${colors.textMuted}`}>
                {enrolledCourses.length} كورس
              </span>
              <span className={`text-xs px-3 py-1 rounded-full ${isDark ? "bg-purple-500/20 text-purple-400" : "bg-purple-200 text-purple-700"}`}>
                {enrolledCourses.filter(c => c.progress === 100).length} مكتمل
              </span>
            </div>
          </div>

          {/* الفلاتر */}
          <div className="flex flex-wrap gap-2 mb-6">
            {["الكل", "متقدم", "مبتدئ", "مكتمل"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  activeFilter === filter
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30"
                    : isDark 
                      ? "bg-gray-800 text-gray-400 hover:bg-gray-700" 
                      : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* شبكة الكورسات */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {filteredCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`group relative overflow-hidden rounded-2xl border ${course.borderColor} ${colors.glass} transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/20`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${course.color} opacity-50`} />
                
                <div className="relative z-10 p-5 sm:p-6">
                  {/* رأس الكرت */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="text-4xl">{course.image}</div>
                      <div>
                        <h3 className={`text-base sm:text-lg font-bold ${colors.text}`}>
                          {course.title}
                        </h3>
                        <p className={`text-xs ${colors.textMuted}`}>{course.teacher}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      course.progress === 100 
                        ? 'bg-green-500/20 text-green-400' 
                        : course.progress > 50 
                        ? 'bg-blue-500/20 text-blue-400' 
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {course.progress === 100 ? '✅ مكتمل' : `${course.progress}%`}
                    </span>
                  </div>

                  {/* شريط التقدم */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs mb-1">
                      <span className={colors.textMuted}>التقدم</span>
                      <span className={colors.text}>{course.progress}%</span>
                    </div>
                    <div className={`w-full h-2 rounded-full ${colors.progressBg}`}>
                      <div 
                        className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* تفاصيل الكورس */}
                  <div className="flex flex-wrap gap-3 mb-4 text-xs">
                    <div className={`flex items-center gap-1 ${colors.textMuted}`}>
                      <BookOpen className="w-3 h-3 text-purple-400" />
                      <span>{course.completedLessons}/{course.lessons} درس</span>
                    </div>
                    <div className={`flex items-center gap-1 ${colors.textMuted}`}>
                      <Clock className="w-3 h-3 text-purple-400" />
                      <span>آخر زيارة: {course.lastAccess}</span>
                    </div>
                    <div className={`flex items-center gap-1 ${colors.textMuted}`}>
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                      <span>{course.rating}</span>
                    </div>
                  </div>

                  {/* الدرس القادم */}
                  {course.nextLesson && (
                    <div className={`p-3 rounded-xl mb-4 ${isDark ? "bg-purple-500/10 border border-purple-500/20" : "bg-purple-100/50 border border-purple-200"}`}>
                      <p className={`text-xs ${colors.textMuted}`}>▶ الدرس القادم</p>
                      <p className={`text-sm font-medium ${colors.text}`}>{course.nextLesson}</p>
                    </div>
                  )}

                  {/* الأزرار */}
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Link to={`/course/${course.id}`} className="flex-1">
                      <button className="w-full px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30">
                        {course.progress === 100 ? '📖 مراجعة' : '▶️ متابعة المذاكرة'}
                      </button>
                    </Link>
                    <button className={`px-4 py-2.5 rounded-xl border ${colors.border} ${colors.text} text-sm font-semibold hover:bg-purple-500/10 transition`}>
                      <FileText className="w-4 h-4 inline ml-1" />
                      التفاصيل
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className={`text-center py-12 ${colors.textMuted}`}>
              <div className="text-6xl mb-4">📭</div>
              <p className="text-lg">لا توجد كورسات في هذا التصنيف</p>
              <Link to="/courses">
                <button className="mt-4 px-6 py-3 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700 transition">
                  اكتشف الكورسات
                </button>
              </Link>
            </div>
          )}
        </motion.div>
      </div>

      <Footer isDark={isDark} />
    </div>
  );
}

export default StudentCourses;
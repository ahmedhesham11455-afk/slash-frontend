import { useState } from "react";
import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import { Search, BookOpen, Users, Star, ArrowRight } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function SubjectCourses() {
  const { subjectId } = useParams();
  const [isDark, setIsDark] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const subjectsData = [
    {
      id: 1,
      name: "الرياضيات",
      icon: "📐",
      grade: "الصف الثالث الثانوي",
      section: "علمي علوم",
      courses: [
        { id: 1, title: "رحلة في الفضاء التعليمي", teacher: "أ. أحمد محمد", rating: 4.9, students: 1250, price: "199 جنيه", image: "🚀" },
        { id: 2, title: "الرياضيات المتقدمة", teacher: "أ. خالد إبراهيم", rating: 4.8, students: 980, price: "149 جنيه", image: "📊" },
        { id: 3, title: "تأسيس رياضيات", teacher: "أ. أحمد محمد", rating: 4.7, students: 2100, price: "مجاني", image: "📐" },
      ]
    },
    {
      id: 2,
      name: "الفيزياء",
      icon: "⚡",
      grade: "الصف الثالث الثانوي",
      section: "علمي علوم",
      courses: [
        { id: 4, title: "فيزياء المركبات الفضائية", teacher: "أ. ياسمين عبدالله", rating: 4.9, students: 1560, price: "199 جنيه", image: "🚀" },
        { id: 5, title: "الفيزياء الحديثة", teacher: "أ. محمود حسين", rating: 4.8, students: 1320, price: "149 جنيه", image: "⚛️" },
      ]
    },
    {
      id: 3,
      name: "الكيمياء",
      icon: "🧪",
      grade: "الصف الثالث الثانوي",
      section: "علمي علوم",
      courses: [
        { id: 6, title: "كيمياء النجوم", teacher: "أ. سارة محمود", rating: 4.8, students: 890, price: "149 جنيه", image: "🧪" },
        { id: 7, title: "الكيمياء العضوية", teacher: "أ. محمود حسين", rating: 4.7, students: 760, price: "199 جنيه", image: "🔬" },
      ]
    },
  ];

  const subject = subjectsData.find(s => s.id === parseInt(subjectId || "1"));
  
  if (!subject) {
    return (
      <div className={`min-h-screen ${isDark ? "bg-black" : "bg-gray-50"} flex items-center justify-center`}>
        <div className="text-center">
          <h1 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>المادة غير موجودة</h1>
          <Link to="/subjects">
            <button className="mt-4 px-6 py-2 rounded-xl bg-purple-600 text-white hover:bg-purple-700 transition">
              العودة للمواد
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const filteredCourses = subject.courses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.teacher.toLowerCase().includes(searchTerm.toLowerCase())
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
          {/* العودة للمواد */}
          <Link to="/subjects">
            <button className={`flex items-center gap-2 text-sm ${colors.textMuted} hover:text-purple-400 transition-colors mb-4`}>
              <ArrowRight className="w-4 h-4" />
              <span>العودة للمواد</span>
            </button>
          </Link>

          {/* رأس المادة */}
          <div className="flex items-center gap-4 mb-6">
            <div className="text-5xl">{subject.icon}</div>
            <div>
              <h1 className={`text-3xl font-bold ${colors.text}`}>{subject.name}</h1>
              <p className={`text-sm ${colors.textMuted}`}>{subject.grade} • {subject.section}</p>
              <p className={`text-sm ${colors.textMuted}`}>{subject.courses.length} كورس</p>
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

          {/* الكورسات */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredCourses.map((course) => (
              <div key={course.id} className={`p-5 rounded-xl border ${colors.border} ${colors.glass} transition-all hover:border-purple-500`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-4xl">{course.image}</div>
                  <div>
                    <h3 className={`text-lg font-bold ${colors.text}`}>{course.title}</h3>
                    <p className={`text-sm ${colors.textMuted}`}>أ. {course.teacher}</p>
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

export default SubjectCourses;

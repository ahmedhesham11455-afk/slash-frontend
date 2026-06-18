import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Search, BookOpen, Users, Star, ArrowLeft } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function Subjects() {
  const [isDark, setIsDark] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("الكل");

  const subjects = [
    { id: 1, name: "الرياضيات", icon: "📐", grade: "الصف الثالث الثانوي", section: "علمي علوم", courses: 12 },
    { id: 2, name: "الفيزياء", icon: "⚡", grade: "الصف الثالث الثانوي", section: "علمي علوم", courses: 8 },
    { id: 3, name: "الكيمياء", icon: "🧪", grade: "الصف الثالث الثانوي", section: "علمي علوم", courses: 6 },
    { id: 4, name: "الأحياء", icon: "🔬", grade: "الصف الثالث الثانوي", section: "علمي علوم", courses: 5 },
    { id: 5, name: "اللغة العربية", icon: "📖", grade: "الصف الثالث الثانوي", section: "أدبي", courses: 10 },
    { id: 6, name: "التاريخ", icon: "🏛️", grade: "الصف الثالث الثانوي", section: "أدبي", courses: 4 },
    { id: 7, name: "الرياضيات", icon: "📐", grade: "الصف الثاني الثانوي", section: "علمي رياضة", courses: 8 },
    { id: 8, name: "الفيزياء", icon: "⚡", grade: "الصف الثاني الثانوي", section: "علمي علوم", courses: 6 },
  ];

  const filteredSubjects = subjects.filter(sub => {
    const matchesSearch = sub.name.includes(searchTerm);
    const matchesGrade = selectedGrade === "الكل" || sub.grade === selectedGrade;
    return matchesSearch && matchesGrade;
  });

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
          {/* العنوان وزر الرجوع */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="text-right">
              <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>📚 المواد الدراسية</h1>
              <p className={`text-sm ${colors.textMuted}`}>جميع المواد المتاحة على المنصة</p>
            </div>
            <Link to="/">
              <button className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${colors.border} ${colors.text} hover:bg-purple-500/10 transition`}>
                <ArrowLeft className="w-4 h-4" />
                <span>العودة للرئيسية</span>
              </button>
            </Link>
          </div>

          {/* البحث والفلاتر */}
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                <input
                  type="text"
                  placeholder="ابحث عن مادة..."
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
              <option>الكل</option>
              <option>الصف الأول الثانوي</option>
              <option>الصف الثاني الثانوي</option>
              <option>الصف الثالث الثانوي</option>
            </select>

            <button 
              onClick={() => {
                setSearchTerm("");
                setSelectedGrade("الكل");
              }}
              className="px-6 py-3.5 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-500/20 transition"
            >
              مسح الكل
            </button>
          </div>

          <div className={`text-sm mb-4 ${colors.textMuted}`}>
            عرض {filteredSubjects.length} مادة
          </div>

          {/* قائمة المواد */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredSubjects.map((subject) => (
              <div key={subject.id} className={`p-5 rounded-xl border ${colors.border} ${colors.glass} transition-all hover:border-purple-500`}>
                <div className="flex items-center gap-4 mb-3">
                  <div className="text-4xl">{subject.icon}</div>
                  <div>
                    <h3 className={`text-lg font-bold ${colors.text}`}>{subject.name}</h3>
                    <p className={`text-sm ${colors.textMuted}`}>{subject.grade}</p>
                    <p className={`text-xs ${colors.textMuted}`}>{subject.section} • {subject.courses} كورس</p>
                  </div>
                </div>
                <Link to={`/subject/${subject.id}`}>
                  <button className="w-full mt-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30">
                    دخول الكورسات 🚀
                  </button>
                </Link>
              </div>
            ))}
          </div>

          {filteredSubjects.length === 0 && (
            <div className={`text-center py-12 ${colors.textMuted}`}>
              <p className="text-lg">لا توجد مواد تطابق بحثك</p>
            </div>
          )}
        </motion.div>
      </div>

      <Footer isDark={isDark} />
    </div>
  );
}

export default Subjects;

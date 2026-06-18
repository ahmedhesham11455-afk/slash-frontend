import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Search, Star, Users, ArrowLeft } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function Teachers() {
  const [isDark, setIsDark] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("الكل");

  const teachers = [
    { id: 1, name: "أ. أحمد محمد", subject: "الرياضيات", rating: 4.9, students: 3400, image: "👨‍🏫" },
    { id: 2, name: "أ. ياسمين عبدالله", subject: "الفيزياء", rating: 4.8, students: 2800, image: "👩‍🏫" },
    { id: 3, name: "أ. محمود حسين", subject: "الكيمياء", rating: 4.9, students: 2500, image: "👨‍🏫" },
    { id: 4, name: "أ. نورهان علي", subject: "الأحياء", rating: 4.8, students: 2200, image: "👩‍🏫" },
    { id: 5, name: "أ. خالد إبراهيم", subject: "اللغة العربية", rating: 4.9, students: 3100, image: "👨‍🏫" },
    { id: 6, name: "أ. سارة محمود", subject: "اللغة الإنجليزية", rating: 4.8, students: 2900, image: "👩‍🏫" },
    { id: 7, name: "أ. عمر حسن", subject: "التاريخ", rating: 4.7, students: 1800, image: "👨‍🏫" },
  ];

  const filteredTeachers = teachers.filter(teacher => {
    const matchesSearch = teacher.name.includes(searchTerm) || teacher.subject.includes(searchTerm);
    const matchesSubject = selectedSubject === "الكل" || teacher.subject === selectedSubject;
    return matchesSearch && matchesSubject;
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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="text-right">
              <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>👨‍🏫 المدرسين</h1>
              <p className={`text-sm ${colors.textMuted}`}>جميع المدرسين على المنصة</p>
            </div>
            <Link to="/">
              <button className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${colors.border} ${colors.text} hover:bg-purple-500/10 transition`}>
                <ArrowLeft className="w-4 h-4" />
                <span>العودة للرئيسية</span>
              </button>
            </Link>
          </div>

          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                <input
                  type="text"
                  placeholder="ابحث عن مدرس..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full p-3.5 pr-12 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                />
              </div>
            </div>

            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className={`p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"} focus:border-purple-500 focus:outline-none transition-all`}
            >
              <option>الكل</option>
              <option>الرياضيات</option>
              <option>الفيزياء</option>
              <option>الكيمياء</option>
              <option>الأحياء</option>
              <option>اللغة العربية</option>
              <option>اللغة الإنجليزية</option>
              <option>التاريخ</option>
            </select>

            <button 
              onClick={() => {
                setSearchTerm("");
                setSelectedSubject("الكل");
              }}
              className="px-6 py-3.5 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-500/20 transition"
            >
              مسح الكل
            </button>
          </div>

          <div className={`text-sm mb-4 ${colors.textMuted}`}>
            عرض {filteredTeachers.length} مدرس
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredTeachers.map((teacher) => (
              <div key={teacher.id} className={`p-5 rounded-xl border ${colors.border} ${colors.glass} transition-all hover:border-purple-500`}>
                <div className="flex items-center gap-4 mb-3">
                  <div className="text-5xl">{teacher.image}</div>
                  <div>
                    <h3 className={`text-lg font-bold ${colors.text}`}>{teacher.name}</h3>
                    <p className={`text-sm ${colors.textMuted}`}>{teacher.subject}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className={`text-sm ${colors.text}`}>{teacher.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4 text-purple-400" />
                        <span className={`text-sm ${colors.textMuted}`}>{teacher.students}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <Link to={`/teacher/${teacher.id}`}>
                  <button className="w-full mt-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30">
                    عرض الكورسات 🚀
                  </button>
                </Link>
              </div>
            ))}
          </div>

          {filteredTeachers.length === 0 && (
            <div className={`text-center py-12 ${colors.textMuted}`}>
              <p className="text-lg">لا توجد مدرسين تطابق بحثك</p>
            </div>
          )}
        </motion.div>
      </div>

      <Footer isDark={isDark} />
    </div>
  );
}

export default Teachers;

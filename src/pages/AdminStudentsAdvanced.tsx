import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Plus, Edit2, Trash2, Search, X, Check,
  Users, Star, ChevronLeft, Download,
  FileSpreadsheet, Filter, Calendar,
  Award, TrendingUp, TrendingDown,
  UserCheck, UserX, Clock, Eye
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import AdminSidebar from "../components/layout/AdminSidebar";

function AdminStudentsAdvanced() {
  const [isDark, setIsDark] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterGrade, setFilterGrade] = useState("الكل");
  const [filterTeacher, setFilterTeacher] = useState("الكل");
  const [sortBy, setSortBy] = useState("name");

  // ✅ بيانات الطلاب المتقدمة (مؤقتة)
  const students = [
    { id: 1, name: "أحمد محمد", email: "ahmed@email.com", phone: "0123456789", grade: "الصف الثالث الثانوي", teacher: "أ. أحمد محمد", courses: 3, exams: 12, assignments: 8, avgGrade: 92, lastActive: "15/06/2025", status: "active", wallet: 150 },
    { id: 2, name: "نورهان علي", email: "nourhan@email.com", phone: "0123456788", grade: "الصف الثالث الثانوي", teacher: "أ. ياسمين عبدالله", courses: 2, exams: 8, assignments: 5, avgGrade: 88, lastActive: "14/06/2025", status: "active", wallet: 250 },
    { id: 3, name: "محمود حسن", email: "mahmoud@email.com", phone: "0123456787", grade: "الصف الثاني الثانوي", teacher: "أ. محمود حسين", courses: 1, exams: 4, assignments: 2, avgGrade: 75, lastActive: "10/06/2025", status: "inactive", wallet: 0 },
    { id: 4, name: "سارة محمود", email: "sara@email.com", phone: "0123456786", grade: "الصف الثالث الثانوي", teacher: "أ. أحمد محمد", courses: 4, exams: 15, assignments: 10, avgGrade: 95, lastActive: "13/06/2025", status: "active", wallet: 300 },
    { id: 5, name: "يوسف أحمد", email: "youssef@email.com", phone: "0123456785", grade: "الصف الأول الثانوي", teacher: "أ. نورهان علي", courses: 2, exams: 6, assignments: 4, avgGrade: 70, lastActive: "12/06/2025", status: "active", wallet: 100 },
    { id: 6, name: "فاطمة حسن", email: "fatma@email.com", phone: "0123456784", grade: "الصف الثالث الثانوي", teacher: "أ. أحمد محمد", courses: 5, exams: 20, assignments: 12, avgGrade: 98, lastActive: "15/06/2025", status: "active", wallet: 450 },
  ];

  // ✅ فلترة الطلاب
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.includes(searchTerm) || student.email.includes(searchTerm);
    const matchesGrade = filterGrade === "الكل" || student.grade === filterGrade;
    const matchesTeacher = filterTeacher === "الكل" || student.teacher === filterTeacher;
    return matchesSearch && matchesGrade && matchesTeacher;
  });

  // ✅ ترتيب الطلاب
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "avgGrade") return b.avgGrade - a.avgGrade;
    if (sortBy === "courses") return b.courses - a.courses;
    return 0;
  });

  // ✅ أفضل وأقل الطلاب
  const topStudents = [...students].sort((a, b) => b.avgGrade - a.avgGrade).slice(0, 3);
  const bottomStudents = [...students].sort((a, b) => a.avgGrade - b.avgGrade).slice(0, 3);

  // ✅ تصدير البيانات (محاكاة)
  const handleExport = () => {
    alert("جاري تصدير بيانات الطلاب إلى Excel...");
  };

  const handleExportTeacher = (teacherName: string) => {
    alert(`جاري تصدير بيانات طلاب المدرس: ${teacherName}`);
  };

  const handleExportGrade = (grade: string) => {
    alert(`جاري تصدير بيانات طلاب الصف: ${grade}`);
  };

  const lightModeColors = {
    bg: "bg-gray-800",
    text: "text-gray-100",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-400/30",
    glass: "bg-white/30 backdrop-blur-xl",
    cardBg: "bg-white/95",
    input: "bg-gray-200",
    price: "text-purple-600",
  };

  const darkModeColors = {
    bg: "bg-black",
    text: "text-white",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-500/30",
    glass: "bg-purple-500/10 backdrop-blur-xl",
    cardBg: "bg-slate-950/95",
    input: "bg-gray-800",
    price: "text-purple-400",
  };

  const colors = isDark ? darkModeColors : lightModeColors;

  return (
    <div className={`relative min-h-screen overflow-x-hidden transition-colors duration-500 ${colors.bg}`}>
      
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/5 to-transparent" />
      </div>

      <Header isDark={isDark} setIsDark={setIsDark} />

      <div className="flex">
        <AdminSidebar isDark={isDark} isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
        
        <div className="flex-1 transition-all duration-300 px-4 sm:px-6 lg:px-8 py-8" style={{ marginRight: sidebarOpen ? '240px' : '72px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-2xl border ${colors.border} ${colors.glass} p-6 sm:p-8`}
          >
            {/* العنوان */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="text-right">
                <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>📊 تقارير الطلاب المتقدمة</h1>
                <p className={`text-sm ${colors.textMuted}`}>تحليل شامل لأداء الطلاب</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleExport}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  تصدير الكل
                </button>
              </div>
            </div>

            {/* أفضل وأقل الطلاب */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className={`p-5 rounded-xl border ${colors.border} ${colors.glass}`}>
                <h3 className={`text-base font-bold mb-4 ${colors.text} flex items-center gap-2`}>
                  <TrendingUp className="w-5 h-5 text-green-400" />
                  أفضل الطلاب
                </h3>
                <div className="space-y-3">
                  {topStudents.map((student) => (
                    <div key={student.id} className={`flex items-center justify-between p-3 rounded-xl ${colors.glass} border ${colors.border}`}>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold">
                          {student.name.charAt(0)}
                        </div>
                        <div>
                          <p className={`text-sm font-medium ${colors.text}`}>{student.name}</p>
                          <p className={`text-xs ${colors.textMuted}`}>{student.teacher}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-yellow-500" />
                        <span className={`text-sm font-bold ${colors.text}`}>{student.avgGrade}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`p-5 rounded-xl border ${colors.border} ${colors.glass}`}>
                <h3 className={`text-base font-bold mb-4 ${colors.text} flex items-center gap-2`}>
                  <TrendingDown className="w-5 h-5 text-red-400" />
                  أقل الطلاب
                </h3>
                <div className="space-y-3">
                  {bottomStudents.map((student) => (
                    <div key={student.id} className={`flex items-center justify-between p-3 rounded-xl ${colors.glass} border ${colors.border}`}>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold">
                          {student.name.charAt(0)}
                        </div>
                        <div>
                          <p className={`text-sm font-medium ${colors.text}`}>{student.name}</p>
                          <p className={`text-xs ${colors.textMuted}`}>{student.teacher}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-bold ${colors.text}`}>{student.avgGrade}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* أدوات التصدير */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <button
                onClick={handleExport}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border ${colors.border} ${colors.glass} hover:border-purple-500 transition`}
              >
                <FileSpreadsheet className="w-4 h-4 text-green-400" />
                <span className={colors.text}>تصدير جميع الطلاب</span>
              </button>
              <button
                onClick={() => handleExportTeacher("أ. أحمد محمد")}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border ${colors.border} ${colors.glass} hover:border-purple-500 transition`}
              >
                <Users className="w-4 h-4 text-blue-400" />
                <span className={colors.text}>تصدير طلاب مدرس</span>
              </button>
              <button
                onClick={() => handleExportGrade("الصف الثالث الثانوي")}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border ${colors.border} ${colors.glass} hover:border-purple-500 transition`}
              >
                <Filter className="w-4 h-4 text-purple-400" />
                <span className={colors.text}>تصدير طلاب صف</span>
              </button>
            </div>

            {/* جدول الطلاب المتقدم */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className={`border-b ${colors.border}`}>
                  <tr className={`text-sm ${colors.textMuted}`}>
                    <th className="text-right p-4">#</th>
                    <th className="text-right p-4 cursor-pointer" onClick={() => setSortBy("name")}>الطالب</th>
                    <th className="text-right p-4">المدرس</th>
                    <th className="text-right p-4">الصف</th>
                    <th className="text-right p-4 cursor-pointer" onClick={() => setSortBy("courses")}>الكورسات</th>
                    <th className="text-right p-4">الامتحانات</th>
                    <th className="text-right p-4 cursor-pointer" onClick={() => setSortBy("avgGrade")}>المعدل</th>
                    <th className="text-right p-4">المحفظة</th>
                    <th className="text-right p-4">آخر نشاط</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedStudents.map((student) => (
                    <tr key={student.id} className={`border-b ${colors.border} hover:bg-purple-500/5 transition`}>
                      <td className="p-4 text-sm text-gray-400">{student.id}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold">
                            {student.name.charAt(0)}
                          </div>
                          <div>
                            <span className={`font-medium ${colors.text}`}>{student.name}</span>
                            <p className={`text-xs ${colors.textMuted}`}>{student.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className={`p-4 text-sm ${colors.text}`}>{student.teacher}</td>
                      <td className={`p-4 text-sm ${colors.text}`}>{student.grade}</td>
                      <td className={`p-4 text-sm ${colors.text}`}>{student.courses}</td>
                      <td className={`p-4 text-sm ${colors.text}`}>{student.exams}</td>
                      <td className="p-4">
                        <span className={`text-sm font-bold ${student.avgGrade >= 90 ? 'text-green-400' : student.avgGrade >= 80 ? 'text-yellow-400' : 'text-red-400'}`}>
                          {student.avgGrade}%
                        </span>
                      </td>
                      <td className={`p-4 text-sm ${colors.price}`}>{student.wallet} جنيه</td>
                      <td className={`p-4 text-sm ${colors.text}`}>{student.lastActive}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer isDark={isDark} />
    </div>
  );
}

export default AdminStudentsAdvanced;
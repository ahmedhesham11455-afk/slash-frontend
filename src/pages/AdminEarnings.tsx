import { useState } from "react";
import { motion } from "framer-motion";
import { 
  DollarSign, Users, Search, ChevronLeft, 
  Filter, Download, Eye, TrendingUp, 
  Calendar, Clock, User, BookOpen,
  ArrowUp, ArrowDown, Printer, FileText,
  Award, Star, CheckCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function AdminEarnings() {
  const [isDark, setIsDark] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPeriod, setFilterPeriod] = useState("هذا الشهر");
  const [selectedTeacher, setSelectedTeacher] = useState<any>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // ✅ بيانات أرباح المدرسين (مؤقتة)
  const teacherEarnings = [
    {
      id: 1,
      name: "أ. أحمد محمد",
      subject: "الرياضيات",
      totalEarnings: 12500,
      courses: 5,
      students: 340,
      rating: 4.9,
      image: "👨‍🏫",
      status: "active",
      details: [
        { course: "رحلة في الفضاء التعليمي", students: 120, earnings: 4800 },
        { course: "تأسيس رياضيات", students: 150, earnings: 4500 },
        { course: "الرياضيات المتقدمة", students: 70, earnings: 3200 },
      ]
    },
    {
      id: 2,
      name: "أ. ياسمين عبدالله",
      subject: "الفيزياء",
      totalEarnings: 9800,
      courses: 4,
      students: 280,
      rating: 4.8,
      image: "👩‍🏫",
      status: "active",
      details: [
        { course: "فيزياء المركبات الفضائية", students: 160, earnings: 5600 },
        { course: "الفيزياء الحديثة", students: 120, earnings: 4200 },
      ]
    },
    {
      id: 3,
      name: "أ. محمود حسين",
      subject: "الكيمياء",
      totalEarnings: 6500,
      courses: 3,
      students: 190,
      rating: 4.9,
      image: "👨‍🏫",
      status: "active",
      details: [
        { course: "كيمياء النجوم", students: 110, earnings: 3800 },
        { course: "الكيمياء العضوية", students: 80, earnings: 2700 },
      ]
    },
    {
      id: 4,
      name: "أ. نورهان علي",
      subject: "الأحياء",
      totalEarnings: 4200,
      courses: 2,
      students: 120,
      rating: 4.8,
      image: "👩‍🏫",
      status: "active",
      details: [
        { course: "الأحياء الجزيئية", students: 70, earnings: 2400 },
        { course: "الأحياء الفضائية", students: 50, earnings: 1800 },
      ]
    },
  ];

  const filteredTeachers = teacherEarnings.filter(teacher =>
    teacher.name.includes(searchTerm) || teacher.subject.includes(searchTerm)
  );

  // ✅ إحصائيات عامة
  const totalEarnings = teacherEarnings.reduce((acc, t) => acc + t.totalEarnings, 0);
  const totalTeachers = teacherEarnings.length;
  const totalStudents = teacherEarnings.reduce((acc, t) => acc + t.students, 0);
  const avgRating = (teacherEarnings.reduce((acc, t) => acc + t.rating, 0) / teacherEarnings.length).toFixed(1);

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
              <div className="flex items-center gap-3">
                <Link to="/dashboard/admin">
                  <button className={`p-2 rounded-xl border ${colors.border} hover:bg-purple-500/10 transition`}>
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                </Link>
                <div>
                  <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>💰 أرباح المدرسين</h1>
                  <p className={`text-sm ${colors.textMuted}`}>نظرة عامة على أرباح المدرسين</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={filterPeriod}
                onChange={(e) => setFilterPeriod(e.target.value)}
                className={`p-2 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:outline-none focus:border-purple-500`}
              >
                <option>هذا الشهر</option>
                <option>هذا الأسبوع</option>
                <option>هذا العام</option>
              </select>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700 transition">
                <Download className="w-4 h-4" />
                تصدير
              </button>
            </div>
          </div>

          {/* إحصائيات سريعة */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
            {[
              { label: "إجمالي الأرباح", value: `${totalEarnings} جنيه`, icon: DollarSign, color: "text-green-400" },
              { label: "عدد المدرسين", value: totalTeachers, icon: Users, color: "text-blue-400" },
              { label: "الطلاب", value: totalStudents, icon: User, color: "text-purple-400" },
              { label: "متوسط التقييم", value: avgRating, icon: Star, color: "text-yellow-400" },
            ].map((stat, index) => (
              <div key={index} className={`p-4 rounded-xl text-center ${colors.glass} border ${colors.border}`}>
                <stat.icon className={`w-5 h-5 ${stat.color} mx-auto mb-1`} />
                <p className={`text-xl font-bold ${colors.text}`}>{stat.value}</p>
                <p className={`text-xs ${colors.textMuted}`}>{stat.label}</p>
              </div>
            ))}
          </div>

          {/* بحث */}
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
            <button 
              onClick={() => setSearchTerm("")}
              className="px-6 py-3.5 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-500/20 transition"
            >
              مسح الكل
            </button>
          </div>

          <div className={`text-sm mb-4 ${colors.textMuted}`}>
            عرض {filteredTeachers.length} مدرس
          </div>

          {/* جدول أرباح المدرسين */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={`border-b ${colors.border}`}>
                <tr className={`text-sm ${colors.textMuted}`}>
                  <th className="text-right p-4">#</th>
                  <th className="text-right p-4">المدرس</th>
                  <th className="text-right p-4">المادة</th>
                  <th className="text-right p-4">الطلاب</th>
                  <th className="text-right p-4">الكورسات</th>
                  <th className="text-right p-4">التقييم</th>
                  <th className="text-right p-4">إجمالي الأرباح</th>
                  <th className="text-right p-4">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filteredTeachers.map((teacher) => (
                  <tr key={teacher.id} className={`border-b ${colors.border} hover:bg-purple-500/5 transition`}>
                    <td className="p-4 text-sm text-gray-400">{teacher.id}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{teacher.image}</span>
                        <div>
                          <span className={`font-medium ${colors.text}`}>{teacher.name}</span>
                          <p className={`text-xs ${colors.textMuted}`}>{teacher.subject}</p>
                        </div>
                      </div>
                    </td>
                    <td className={`p-4 text-sm ${colors.text}`}>{teacher.subject}</td>
                    <td className={`p-4 text-sm ${colors.text}`}>{teacher.students}</td>
                    <td className={`p-4 text-sm ${colors.text}`}>{teacher.courses}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className={`text-sm ${colors.text}`}>{teacher.rating}</span>
                      </div>
                    </td>
                    <td className={`p-4 text-sm font-bold ${colors.price}`}>{teacher.totalEarnings} جنيه</td>
                    <td className="p-4">
                      <button
                        onClick={() => {
                          setSelectedTeacher(teacher);
                          setShowDetailsModal(true);
                        }}
                        className="p-2 rounded-lg hover:bg-purple-500/20 transition text-purple-400"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      <Footer isDark={isDark} />
    </div>
  );
}

export default AdminEarnings;
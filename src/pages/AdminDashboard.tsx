import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  LayoutDashboard, Users, BookOpen, FileText, 
  CreditCard, Settings, Bell, TrendingUp, 
  UserPlus, BookMarked, Award, Calendar,
  ArrowUp, ArrowDown, DollarSign, GraduationCap,
  School, CheckCircle, Clock, AlertCircle,
  Package, Tags, Code, BarChart, Video,
  Clipboard, File, PenTool, UserCog,
  FileSpreadsheet, Eye
} from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import AdminSidebar from "../components/layout/AdminSidebar";

function AdminDashboard() {
  const [isDark, setIsDark] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState("هذا الشهر");

  // ✅ إحصائيات عامة
  const stats = [
    { 
      label: "إجمالي الطلاب", 
      value: "12,450", 
      change: "+12.5%", 
      trend: "up",
      icon: Users,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      border: "border-purple-500/30"
    },
    { 
      label: "إجمالي المدرسين", 
      value: "320", 
      change: "+8.3%", 
      trend: "up",
      icon: GraduationCap,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      border: "border-blue-500/30"
    },
    { 
      label: "الإيرادات", 
      value: "125,000 جنيه", 
      change: "+22.7%", 
      trend: "up",
      icon: DollarSign,
      color: "text-green-400",
      bg: "bg-green-500/10",
      border: "border-green-500/30"
    },
    { 
      label: "السناتر", 
      value: "85", 
      change: "+5.2%", 
      trend: "up",
      icon: School,
      color: "text-orange-400",
      bg: "bg-orange-500/10",
      border: "border-orange-500/30"
    },
  ];

  // ✅ روابط الإدارة السريعة (مضاف فيها كل الروابط الجديدة)
  const adminLinks = [
    { label: "إدارة المواد", icon: BookOpen, path: "/dashboard/admin/subjects", color: "from-purple-500 to-pink-500" },
    { label: "إدارة الكورسات", icon: FileText, path: "/dashboard/admin/courses", color: "from-blue-500 to-cyan-500" },
    { label: "إدارة الباقات", icon: Package, path: "/dashboard/admin/packages", color: "from-green-500 to-emerald-500" },
    { label: "إدارة المدرسين", icon: Users, path: "/dashboard/admin/teachers", color: "from-orange-500 to-red-500" },
    { label: "إدارة الطلاب", icon: UserPlus, path: "/dashboard/admin/students", color: "from-yellow-500 to-amber-500" },
    { label: "تقارير الطلاب", icon: FileSpreadsheet, path: "/dashboard/admin/students-advanced", color: "from-cyan-500 to-blue-500" },
    { label: "إدارة الأكواد", icon: Code, path: "/dashboard/admin/codes", color: "from-cyan-500 to-blue-500" },
    { label: "إدارة المدفوعات", icon: CreditCard, path: "/dashboard/admin/payments", color: "from-purple-500 to-indigo-500" },
    { label: "أرباح المدرسين", icon: DollarSign, path: "/dashboard/admin/earnings", color: "from-green-500 to-emerald-500" },
    { label: "إدارة المحتوى", icon: Video, path: "/dashboard/admin/content", color: "from-pink-500 to-rose-500" },
  ];

  // ✅ آخر المدفوعات
  const recentPayments = [
    { id: 1, student: "أحمد محمد", amount: 199, date: "15/06/2025", status: "success", method: "بطاقة" },
    { id: 2, student: "نورهان علي", amount: 149, date: "15/06/2025", status: "pending", method: "فودافون كاش" },
    { id: 3, student: "محمود حسن", amount: 999, date: "14/06/2025", status: "success", method: "إنستا باي" },
    { id: 4, student: "سارة محمود", amount: 199, date: "14/06/2025", status: "failed", method: "بطاقة" },
  ];

  // ✅ الاشتراكات المنتهية
  const expiringSubscriptions = [
    { student: "أحمد محمد", course: "المراجعة النهائية في الفيزياء", endDate: "20/06/2025", daysLeft: 2 },
    { student: "نورهان علي", course: "اللغة الفرنسية - المستوى المتقدم", endDate: "22/06/2025", daysLeft: 4 },
    { student: "محمود حسن", course: "باقة علمي علوم", endDate: "25/06/2025", daysLeft: 7 },
  ];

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
                <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>📊 لوحة التحكم</h1>
                <p className={`text-sm ${colors.textMuted}`}>نظرة عامة على أداء المنصة</p>
              </div>
              <div className="flex items-center gap-3">
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className={`p-2 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:outline-none focus:border-purple-500`}
                >
                  <option>هذا الشهر</option>
                  <option>هذا الأسبوع</option>
                  <option>هذا العام</option>
                </select>
                <button className={`p-2 rounded-xl border ${colors.border} hover:bg-purple-500/10 transition`}>
                  <Bell className="w-5 h-5 text-purple-400" />
                </button>
              </div>
            </div>

            {/* الإحصائيات */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`p-5 rounded-xl border ${stat.border} ${colors.glass} transition-all hover:border-purple-500`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    <span className={`text-xs flex items-center gap-1 ${stat.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                      {stat.change}
                      {stat.trend === 'up' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                    </span>
                  </div>
                  <h3 className={`text-2xl font-bold ${colors.text}`}>{stat.value}</h3>
                  <p className={`text-sm ${colors.textMuted}`}>{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* روابط الإدارة السريعة */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 mb-8">
              {adminLinks.map((link, index) => (
                <Link key={index} to={link.path}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className={`p-4 rounded-xl border ${colors.border} ${colors.glass} transition-all hover:border-purple-500 cursor-pointer`}
                  >
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center mb-2`}>
                      <link.icon className="w-5 h-5 text-white" />
                    </div>
                    <p className={`text-sm font-medium ${colors.text}`}>{link.label}</p>
                  </motion.div>
                </Link>
              ))}
            </div>

            {/* الإيرادات اليومية والأسبوعية */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className={`p-5 rounded-xl border ${colors.border} ${colors.glass}`}>
                <h3 className={`text-base font-bold mb-4 ${colors.text}`}>📈 الإيرادات اليومية</h3>
                <div className="flex items-end gap-2 h-48">
                  {[65, 45, 75, 55, 85, 60, 95].map((height, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center gap-1">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ duration: 0.5, delay: index * 0.05 }}
                        className="w-full rounded-full bg-gradient-to-t from-purple-500 to-pink-500"
                        style={{ height: `${height}%` }}
                      />
                      <span className={`text-xs ${colors.textMuted}`}>يوم {index + 1}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`p-5 rounded-xl border ${colors.border} ${colors.glass}`}>
                <h3 className={`text-base font-bold mb-4 ${colors.text}`}>📈 الإيرادات الشهرية</h3>
                <div className="flex items-end gap-2 h-48">
                  {[60, 70, 50, 80, 65, 90, 55, 75, 85, 70, 60, 80].map((height, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center gap-1">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ duration: 0.5, delay: index * 0.04 }}
                        className="w-full rounded-full bg-gradient-to-t from-purple-500 to-pink-500"
                        style={{ height: `${height}%` }}
                      />
                      <span className={`text-xs ${colors.textMuted}`}>شهر {index + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* آخر المدفوعات والاشتراكات المنتهية */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className={`p-5 rounded-xl border ${colors.border} ${colors.glass}`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className={`text-base font-bold ${colors.text}`}>💳 آخر المدفوعات</h3>
                  <Link to="/dashboard/admin/payments">
                    <button className={`text-xs ${colors.textMuted} hover:text-purple-400 transition`}>
                      عرض الكل →
                    </button>
                  </Link>
                </div>
                <div className="space-y-3">
                  {recentPayments.map((payment) => (
                    <div key={payment.id} className={`flex items-center justify-between p-3 rounded-xl ${colors.glass} border ${colors.border}`}>
                      <div>
                        <p className={`text-sm font-medium ${colors.text}`}>{payment.student}</p>
                        <p className={`text-xs ${colors.textMuted}`}>{payment.date} • {payment.method}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-sm font-bold ${payment.status === 'success' ? 'text-green-400' : payment.status === 'pending' ? 'text-yellow-400' : 'text-red-400'}`}>
                          {payment.amount} جنيه
                        </span>
                        <span className={`w-2 h-2 rounded-full ${payment.status === 'success' ? 'bg-green-400' : payment.status === 'pending' ? 'bg-yellow-400' : 'bg-red-400'}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`p-5 rounded-xl border ${colors.border} ${colors.glass}`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className={`text-base font-bold ${colors.text}`}>⏳ اشتراكات منتهية</h3>
                  <Link to="/dashboard/admin/subscriptions">
                    <button className={`text-xs ${colors.textMuted} hover:text-purple-400 transition`}>
                      عرض الكل →
                    </button>
                  </Link>
                </div>
                <div className="space-y-3">
                  {expiringSubscriptions.map((sub, index) => (
                    <div key={index} className={`flex items-center justify-between p-3 rounded-xl ${colors.glass} border ${colors.border}`}>
                      <div>
                        <p className={`text-sm font-medium ${colors.text}`}>{sub.student}</p>
                        <p className={`text-xs ${colors.textMuted}`}>{sub.course}</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-sm font-bold ${sub.daysLeft <= 3 ? 'text-red-400' : 'text-yellow-400'}`}>
                          {sub.daysLeft} أيام
                        </p>
                        <p className={`text-xs ${colors.textMuted}`}>{sub.endDate}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer isDark={isDark} />
    </div>
  );
}

export default AdminDashboard;
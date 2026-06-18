import { useState } from "react";
import { motion } from "framer-motion";
import { 
  CreditCard, CheckCircle, XCircle, Clock, 
  Calendar, Eye, Download, Search, Filter,
  TrendingUp, TrendingDown, DollarSign, Wallet,
  ArrowUpRight, ArrowDownLeft, AlertCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function StudentPayments() {
  const [isDark, setIsDark] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("الكل");

  // بيانات المدفوعات
  const payments = [
    {
      id: 1,
      description: "اشتراك كورس المراجعة النهائية في الفيزياء",
      amount: 199,
      date: "15/06/2025",
      time: "14:30",
      method: "بطاقة ائتمان",
      status: "success",
      reference: "PAY-2025-001",
      course: "المراجعة النهائية في الفيزياء",
    },
    {
      id: 2,
      description: "شحن محفظة - 100 جنيه",
      amount: 100,
      date: "12/06/2025",
      time: "10:15",
      method: "فودافون كاش",
      status: "success",
      reference: "PAY-2025-002",
      course: "شحن محفظة",
    },
    {
      id: 3,
      description: "اشتراك كورس اللغة الفرنسية - المستوى المتقدم",
      amount: 199,
      date: "10/06/2025",
      time: "16:45",
      method: "إنستا باي",
      status: "pending",
      reference: "PAY-2025-003",
      course: "اللغة الفرنسية - المستوى المتقدم",
    },
    {
      id: 4,
      description: "شراء باقة علمي علوم",
      amount: 999,
      date: "08/06/2025",
      time: "09:20",
      method: "بطاقة ائتمان",
      status: "success",
      reference: "PAY-2025-004",
      course: "باقة علمي علوم",
    },
    {
      id: 5,
      description: "شحن محفظة - 50 جنيه",
      amount: 50,
      date: "05/06/2025",
      time: "11:00",
      method: "أورنج كاش",
      status: "failed",
      reference: "PAY-2025-005",
      course: "شحن محفظة",
    },
    {
      id: 6,
      description: "اشتراك كورس العربية - لغات الكون",
      amount: 149,
      date: "01/06/2025",
      time: "13:30",
      method: "بطاقة ائتمان",
      status: "success",
      reference: "PAY-2025-006",
      course: "العربية - لغات الكون",
    },
  ];

  const filteredPayments = payments.filter(p => {
    const matchesSearch = p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "الكل" || p.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // إحصائيات
  const totalSpent = payments.filter(p => p.status === 'success').reduce((acc, p) => acc + p.amount, 0);
  const totalPending = payments.filter(p => p.status === 'pending').reduce((acc, p) => acc + p.amount, 0);
  const totalFailed = payments.filter(p => p.status === 'failed').reduce((acc, p) => acc + p.amount, 0);

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'success':
        return { label: '✅ ناجحة', className: 'bg-green-500/20 text-green-400' };
      case 'pending':
        return { label: '⏳ معلقة', className: 'bg-yellow-500/20 text-yellow-400' };
      case 'failed':
        return { label: '❌ فاشلة', className: 'bg-red-500/20 text-red-400' };
      default:
        return { label: '📝 جديدة', className: 'bg-blue-500/20 text-blue-400' };
    }
  };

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
          {/* العنوان */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="text-right">
              <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>💰 المدفوعات</h1>
              <p className={`text-sm ${colors.textMuted}`}>جميع معاملاتك المالية</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-xs px-3 py-1 rounded-full ${isDark ? "bg-green-500/20 text-green-400" : "bg-green-200 text-green-700"}`}>
                الرصيد: 150 جنيه
              </span>
            </div>
          </div>

          {/* الإحصائيات */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
            {[
              { label: "إجمالي المصروف", value: `${totalSpent} جنيه`, icon: TrendingDown, color: "text-red-400" },
              { label: "معلقة", value: `${totalPending} جنيه`, icon: Clock, color: "text-yellow-400" },
              { label: "فاشلة", value: `${totalFailed} جنيه`, icon: XCircle, color: "text-red-400" },
              { label: "عدد المعاملات", value: payments.length, icon: CreditCard, color: "text-purple-400" },
            ].map((stat, index) => (
              <div key={index} className={`p-4 rounded-xl text-center ${colors.glass} border ${colors.border}`}>
                <stat.icon className={`w-5 h-5 ${stat.color} mx-auto mb-1`} />
                <p className={`text-xl font-bold ${colors.text}`}>{stat.value}</p>
                <p className={`text-xs ${colors.textMuted}`}>{stat.label}</p>
              </div>
            ))}
          </div>

          {/* بحث وفلاتر */}
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                <input
                  type="text"
                  placeholder="ابحث عن معاملة..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full p-3.5 pr-12 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                />
              </div>
            </div>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className={`p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"} focus:border-purple-500 focus:outline-none transition-all`}
            >
              <option>الكل</option>
              <option>success</option>
              <option>pending</option>
              <option>failed</option>
            </select>

            <button 
              onClick={() => {
                setSearchTerm("");
                setFilterStatus("الكل");
              }}
              className="px-6 py-3.5 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-500/20 transition"
            >
              مسح الكل
            </button>
          </div>

          <div className={`text-sm mb-4 ${colors.textMuted}`}>
            عرض {filteredPayments.length} معاملة
          </div>

          {/* قائمة المدفوعات */}
          <div className="space-y-4">
            {filteredPayments.map((payment) => (
              <motion.div
                key={payment.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-5 rounded-xl border ${colors.border} ${colors.glass} transition-all hover:border-purple-500`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className={`text-base font-bold ${colors.text}`}>{payment.description}</h3>
                      <span className={`text-xs px-3 py-1 rounded-full ${getStatusBadge(payment.status).className}`}>
                        {getStatusBadge(payment.status).label}
                      </span>
                    </div>
                    <p className={`text-sm ${colors.textMuted}`}>{payment.course}</p>
                    <div className="flex flex-wrap gap-4 mt-2 text-xs">
                      <span className={colors.textMuted}>📅 {payment.date} - {payment.time}</span>
                      <span className={colors.textMuted}>💳 {payment.method}</span>
                      <span className={colors.textMuted}>🆔 {payment.reference}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className={`text-lg font-bold ${payment.status === 'success' ? 'text-green-400' : payment.status === 'pending' ? 'text-yellow-400' : 'text-red-400'}`}>
                        {payment.amount} جنيه
                      </p>
                      <p className={`text-xs ${colors.textMuted}`}>
                        {payment.status === 'success' ? 'تم الدفع' : 
                         payment.status === 'pending' ? 'في انتظار التأكيد' : 'فشل الدفع'}
                      </p>
                    </div>
                    {payment.status === 'success' && (
                      <button className={`p-2 rounded-xl border ${colors.border} hover:bg-purple-500/10 transition`}>
                        <Download className="w-5 h-5 text-purple-400" />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredPayments.length === 0 && (
            <div className={`text-center py-12 ${colors.textMuted}`}>
              <div className="text-6xl mb-4">📭</div>
              <p className="text-lg">لا توجد معاملات تطابق بحثك</p>
            </div>
          )}
        </motion.div>
      </div>

      <Footer isDark={isDark} />
    </div>
  );
}

export default StudentPayments;
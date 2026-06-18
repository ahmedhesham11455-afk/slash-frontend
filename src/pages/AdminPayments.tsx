import { useState } from "react";
import { motion } from "framer-motion";
import { 
  CreditCard, Search, ChevronLeft, Filter,
  Download, Eye, CheckCircle, XCircle,
  Clock, Calendar, DollarSign, User,
  TrendingUp, TrendingDown, AlertCircle,
  FileText, Printer, ArrowUp, ArrowDown,
  Wallet, Banknote, Zap, Building
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function AdminPayments() {
  const [isDark, setIsDark] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("الكل");
  const [filterMethod, setFilterMethod] = useState("الكل");
  const [selectedPayment, setSelectedPayment] = useState<any>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // بيانات المدفوعات (مؤقتة)
  const [payments, setPayments] = useState([
    { 
      id: 1, 
      student: "أحمد محمد", 
      email: "ahmed@email.com",
      amount: 199,
      date: "15/06/2025",
      time: "14:30",
      method: "card",
      methodLabel: "بطاقة ائتمان",
      status: "success",
      reference: "PAY-2025-001",
      description: "اشتراك كورس المراجعة النهائية في الفيزياء",
      course: "المراجعة النهائية في الفيزياء"
    },
    { 
      id: 2, 
      student: "نورهان علي", 
      email: "nourhan@email.com",
      amount: 149,
      date: "15/06/2025",
      time: "10:15",
      method: "vodafone",
      methodLabel: "فودافون كاش",
      status: "pending",
      reference: "PAY-2025-002",
      description: "شحن محفظة - 100 جنيه",
      course: "شحن محفظة"
    },
    { 
      id: 3, 
      student: "محمود حسن", 
      email: "mahmoud@email.com",
      amount: 999,
      date: "14/06/2025",
      time: "16:45",
      method: "instapay",
      methodLabel: "إنستا باي",
      status: "success",
      reference: "PAY-2025-003",
      description: "شراء باقة علمي علوم",
      course: "باقة علمي علوم"
    },
    { 
      id: 4, 
      student: "سارة محمود", 
      email: "sara@email.com",
      amount: 199,
      date: "14/06/2025",
      time: "09:20",
      method: "card",
      methodLabel: "بطاقة ائتمان",
      status: "failed",
      reference: "PAY-2025-004",
      description: "اشتراك كورس اللغة الفرنسية",
      course: "اللغة الفرنسية - المستوى المتقدم"
    },
    { 
      id: 5, 
      student: "يوسف أحمد", 
      email: "youssef@email.com",
      amount: 299,
      date: "13/06/2025",
      time: "11:00",
      method: "wepay",
      methodLabel: "We Pay",
      status: "success",
      reference: "PAY-2025-005",
      description: "اشتراك كورس العربية",
      course: "العربية - لغات الكون"
    },
  ]);

  // إحصائيات المدفوعات
  const totalRevenue = payments.filter(p => p.status === 'success').reduce((acc, p) => acc + p.amount, 0);
  const totalPending = payments.filter(p => p.status === 'pending').reduce((acc, p) => acc + p.amount, 0);
  const totalFailed = payments.filter(p => p.status === 'failed').reduce((acc, p) => acc + p.amount, 0);
  const totalCount = payments.length;

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.student.includes(searchTerm) || 
                          payment.reference.includes(searchTerm) ||
                          payment.email.includes(searchTerm);
    const matchesStatus = filterStatus === "الكل" || payment.status === filterStatus;
    const matchesMethod = filterMethod === "الكل" || payment.method === filterMethod;
    return matchesSearch && matchesStatus && matchesMethod;
  });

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
                  <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>💰 إدارة المدفوعات</h1>
                  <p className={`text-sm ${colors.textMuted}`}>سجل مالي كامل للمنصة</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700 transition">
                <Download className="w-4 h-4" />
                تصدير تقرير
              </button>
            </div>
          </div>

          {/* إحصائيات سريعة */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
            {[
              { label: "إجمالي الإيرادات", value: `${totalRevenue} جنيه`, icon: DollarSign, color: "text-green-400" },
              { label: "معلقة", value: `${totalPending} جنيه`, icon: Clock, color: "text-yellow-400" },
              { label: "فاشلة", value: `${totalFailed} جنيه`, icon: XCircle, color: "text-red-400" },
              { label: "عدد المعاملات", value: totalCount, icon: CreditCard, color: "text-purple-400" },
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

            <select
              value={filterMethod}
              onChange={(e) => setFilterMethod(e.target.value)}
              className={`p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"} focus:border-purple-500 focus:outline-none transition-all`}
            >
              <option>الكل</option>
              <option>card</option>
              <option>vodafone</option>
              <option>instapay</option>
              <option>wepay</option>
              <option>fawry</option>
            </select>

            <button 
              onClick={() => {
                setSearchTerm("");
                setFilterStatus("الكل");
                setFilterMethod("الكل");
              }}
              className="px-6 py-3.5 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-500/20 transition"
            >
              مسح الكل
            </button>
          </div>

          <div className={`text-sm mb-4 ${colors.textMuted}`}>
            عرض {filteredPayments.length} معاملة
          </div>

          {/* جدول المدفوعات */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={`border-b ${colors.border}`}>
                <tr className={`text-sm ${colors.textMuted}`}>
                  <th className="text-right p-4">#</th>
                  <th className="text-right p-4">الطالب</th>
                  <th className="text-right p-4">المبلغ</th>
                  <th className="text-right p-4">الطريقة</th>
                  <th className="text-right p-4">التاريخ</th>
                  <th className="text-right p-4">الحالة</th>
                  <th className="text-right p-4">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayments.map((payment) => (
                  <tr key={payment.id} className={`border-b ${colors.border} hover:bg-purple-500/5 transition`}>
                    <td className="p-4 text-sm text-gray-400">{payment.id}</td>
                    <td className="p-4">
                      <div>
                        <span className={`font-medium ${colors.text}`}>{payment.student}</span>
                        <p className={`text-xs ${colors.textMuted}`}>{payment.email}</p>
                      </div>
                    </td>
                    <td className={`p-4 text-sm font-bold ${colors.price}`}>{payment.amount} جنيه</td>
                    <td className={`p-4 text-sm ${colors.text}`}>{payment.methodLabel}</td>
                    <td className={`p-4 text-sm ${colors.text}`}>
                      <div>
                        <span>{payment.date}</span>
                        <p className={`text-xs ${colors.textMuted}`}>{payment.time}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`text-xs px-3 py-1 rounded-full ${getStatusBadge(payment.status).className}`}>
                        {getStatusBadge(payment.status).label}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedPayment(payment);
                            setShowDetailsModal(true);
                          }}
                          className="p-2 rounded-lg hover:bg-purple-500/20 transition text-purple-400"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {payment.status === 'success' && (
                          <button className="p-2 rounded-lg hover:bg-purple-500/20 transition text-purple-400">
                            <Printer className="w-4 h-4" />
                          </button>
                        )}
                      </div>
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

export default AdminPayments;
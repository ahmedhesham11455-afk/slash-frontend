import { useState } from "react";
import { motion } from "framer-motion";
import { LogOut, User, BookOpen, CreditCard, Settings, HelpCircle, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function StudentLogout() {
  const [isDark, setIsDark] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // هنا هنضيف منطق تسجيل الخروج (مسح التوكن، البيانات، إلخ)
    console.log("تم تسجيل الخروج");
    // التوجيه لصفحة تسجيل الدخول بعد الخروج
    navigate("/login");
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

  // معلومات المستخدم (مؤقتة)
  const user = {
    name: "أحمد محمد",
    email: "ahmed@email.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
  };

  return (
    <div className={`relative min-h-screen overflow-x-hidden transition-colors duration-500 ${colors.bg}`}>
      
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/5 to-transparent" />
      </div>

      <Header isDark={isDark} setIsDark={setIsDark} />

      <div className="h-24" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-2xl border ${colors.border} ${colors.glass} p-6 sm:p-8`}
        >
          {/* العنوان */}
          <div className="flex items-center gap-3 mb-6">
            <LogOut className="w-6 h-6 text-purple-400" />
            <h1 className={`text-2xl font-bold ${colors.text}`}>تسجيل الخروج</h1>
          </div>

          {/* معلومات المستخدم */}
          <div className={`p-4 rounded-xl ${colors.glass} border ${colors.border} mb-6`}>
            <div className="flex items-center gap-4">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-16 h-16 rounded-full border-2 border-purple-500"
              />
              <div>
                <p className={`text-lg font-bold ${colors.text}`}>{user.name}</p>
                <p className={`text-sm ${colors.textMuted}`}>{user.email}</p>
              </div>
            </div>
          </div>

          {/* روابط سريعة */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            <Link to="/dashboard/student/profile">
              <div className={`flex items-center gap-3 p-3 rounded-xl border ${colors.border} ${colors.glass} hover:border-purple-500 transition cursor-pointer`}>
                <User className="w-5 h-5 text-purple-400" />
                <span className={colors.text}>ملف المستخدم</span>
                <ArrowRight className="w-4 h-4 mr-auto text-gray-500" />
              </div>
            </Link>
            <Link to="/dashboard/student/courses">
              <div className={`flex items-center gap-3 p-3 rounded-xl border ${colors.border} ${colors.glass} hover:border-purple-500 transition cursor-pointer`}>
                <BookOpen className="w-5 h-5 text-purple-400" />
                <span className={colors.text}>كورساتي</span>
                <ArrowRight className="w-4 h-4 mr-auto text-gray-500" />
              </div>
            </Link>
            <Link to="/dashboard/student/payments">
              <div className={`flex items-center gap-3 p-3 rounded-xl border ${colors.border} ${colors.glass} hover:border-purple-500 transition cursor-pointer`}>
                <CreditCard className="w-5 h-5 text-purple-400" />
                <span className={colors.text}>المدفوعات</span>
                <ArrowRight className="w-4 h-4 mr-auto text-gray-500" />
              </div>
            </Link>
            <Link to="/dashboard/student/settings">
              <div className={`flex items-center gap-3 p-3 rounded-xl border ${colors.border} ${colors.glass} hover:border-purple-500 transition cursor-pointer`}>
                <Settings className="w-5 h-5 text-purple-400" />
                <span className={colors.text}>الإعدادات</span>
                <ArrowRight className="w-4 h-4 mr-auto text-gray-500" />
              </div>
            </Link>
          </div>

          {/* زر تسجيل الخروج */}
          {!showConfirm ? (
            <button
              onClick={() => setShowConfirm(true)}
              className={`w-full py-3.5 rounded-xl border border-red-500/50 text-red-400 font-semibold hover:bg-red-500/10 transition flex items-center justify-center gap-2`}
            >
              <LogOut className="w-5 h-5" />
              تسجيل الخروج
            </button>
          ) : (
            <div className={`p-4 rounded-xl border ${isDark ? "border-red-500/30 bg-red-500/10" : "border-red-400/30 bg-red-400/10"}`}>
              <p className={`text-center mb-4 ${colors.text}`}>هل أنت متأكد من رغبتك في تسجيل الخروج؟</p>
              <div className="flex gap-3">
                <button
                  onClick={handleLogout}
                  className="flex-1 py-3 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 transition"
                >
                  نعم، تسجيل الخروج
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  className={`flex-1 py-3 rounded-xl border ${colors.border} ${colors.text} font-semibold hover:bg-purple-500/10 transition`}
                >
                  إلغاء
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      <Footer isDark={isDark} />
    </div>
  );
}

export default StudentLogout;
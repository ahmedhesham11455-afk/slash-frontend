import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useScroll } from "framer-motion";
import { 
  Sun, Moon, Menu, X, UserPlus, LogIn, 
  Wallet, User, Gift, BookOpen, FileText, 
  Clipboard, CreditCard, LogOut, Bell 
} from "lucide-react";

interface HeaderProps {
  isDark: boolean;
  setIsDark: (value: boolean) => void;
}

function Header({ isDark, setIsDark }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(true);
  const [notificationRead, setNotificationRead] = useState(false);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const [scrollProgress, setScrollProgress] = useState(0);

  const isLoggedIn = true;
  const studentAvatar = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop";
  const walletBalance = 150;

  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange((value) => {
      setScrollProgress(value * 100);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // إغلاق النافذة المنبثقة نهائياً
  const handleNotificationAction = (action: 'read' | 'view' | 'close') => {
    if (action === 'read') {
      setNotificationRead(true);
      setShowNotification(false);
    } else if (action === 'view') {
      setNotificationRead(true);
      setShowNotification(false);
      // توجيه المستخدم لصفحة الإشعارات
      window.location.href = '/dashboard/student/notifications';
    } else {
      setShowNotification(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isDark ? "bg-black/40 backdrop-blur-xl border-b border-purple-500/20" : "bg-gray-800/40 backdrop-blur-xl border-b border-purple-400/20"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          {/* اللوجو + المود */}
          <div className="flex items-center gap-4">
            <Link to="/">
              <motion.div whileHover={{ scale: 1.05 }} className={`text-2xl md:text-4xl font-bold ${isDark ? "text-purple-400" : "text-purple-300"}`}>
                SLASH
              </motion.div>
            </Link>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-full ${isDark ? "bg-gray-800 text-yellow-400" : "bg-gray-600 text-yellow-300"}`}
            >
              {isDark ? <Sun size={22} /> : <Moon size={22} />}
            </motion.button>
          </div>

          {/* الأزرار */}
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <>
                {/* المحفظة - تظهر في التابلت والكمبيوتر */}
                <Link to="/dashboard/student/wallet" className="hidden sm:flex items-center gap-1 text-purple-400 hover:text-purple-300 transition">
                  <Wallet className="w-5 h-5" />
                  <span className="text-sm font-medium hidden md:inline">محفظتي</span>
                  <span className="bg-purple-500/20 text-purple-400 text-xs px-2 py-0.5 rounded-full">
                    {walletBalance} جنيه
                  </span>
                </Link>

                {/* صورة الطالب (Dropdown) - تظهر في الموبيل والتابلت والكمبيوتر */}
                <div className="relative">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 focus:outline-none"
                  >
                    <img
                      src={studentAvatar}
                      alt="Student"
                      className="w-10 h-10 rounded-full border-2 border-purple-500 hover:border-purple-400 transition"
                    />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute left-0 mt-2 w-56 bg-gray-900/95 backdrop-blur-xl border border-purple-500/30 rounded-2xl shadow-2xl shadow-purple-500/20 py-2 z-50">
                      <Link to="/dashboard/student/profile" className="flex items-center gap-3 px-4 py-2.5 hover:bg-purple-500/20 transition" onClick={() => setDropdownOpen(false)}>
                        <User className="w-5 h-5 text-purple-400" />
                        <span className="text-gray-300">ملف المستخدم</span>
                      </Link>
                      <Link to="/dashboard/student/redeem" className="flex items-center gap-3 px-4 py-2.5 hover:bg-purple-500/20 transition" onClick={() => setDropdownOpen(false)}>
                        <Gift className="w-5 h-5 text-purple-400" />
                        <span className="text-gray-300">شحن كود</span>
                      </Link>
                      <Link to="/dashboard/student/courses" className="flex items-center gap-3 px-4 py-2.5 hover:bg-purple-500/20 transition" onClick={() => setDropdownOpen(false)}>
                        <BookOpen className="w-5 h-5 text-purple-400" />
                        <span className="text-gray-300">كورساتي</span>
                      </Link>
                      <Link to="/dashboard/student/exams" className="flex items-center gap-3 px-4 py-2.5 hover:bg-purple-500/20 transition" onClick={() => setDropdownOpen(false)}>
                        <FileText className="w-5 h-5 text-purple-400" />
                        <span className="text-gray-300">الامتحانات</span>
                      </Link>
                      <Link to="/dashboard/student/assignments" className="flex items-center gap-3 px-4 py-2.5 hover:bg-purple-500/20 transition" onClick={() => setDropdownOpen(false)}>
                        <Clipboard className="w-5 h-5 text-purple-400" />
                        <span className="text-gray-300">الواجبات</span>
                      </Link>
                      <Link to="/dashboard/student/payments" className="flex items-center gap-3 px-4 py-2.5 hover:bg-purple-500/20 transition" onClick={() => setDropdownOpen(false)}>
                        <CreditCard className="w-5 h-5 text-purple-400" />
                        <span className="text-gray-300">المدفوعات</span>
                      </Link>
                      <div className="border-t border-purple-500/20 my-1"></div>
                      <button className="flex items-center gap-3 px-4 py-2.5 w-full text-left hover:bg-purple-500/20 transition text-red-400">
                        <LogOut className="w-5 h-5" />
                        <span>تسجيل الخروج</span>
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link to="/signup">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-sm font-medium transition-all ${location.pathname === "/signup" ? (isDark ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30" : "bg-purple-500 text-white shadow-lg shadow-purple-400/30") : isDark ? "bg-transparent border border-purple-500 text-purple-400 hover:bg-purple-500/20" : "bg-transparent border border-purple-400 text-purple-300 hover:bg-purple-400/20"}`}
                  >
                    <UserPlus size={18} />
                    <span>إنشاء حساب</span>
                  </motion.button>
                </Link>
                <Link to="/login">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-sm font-medium transition-all ${location.pathname === "/login" ? (isDark ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30" : "bg-purple-500 text-white shadow-lg shadow-purple-400/30") : isDark ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30 hover:bg-purple-700" : "bg-purple-500 text-white shadow-lg shadow-purple-400/30 hover:bg-purple-600"}`}
                  >
                    <LogIn size={18} />
                    <span>تسجيل دخول</span>
                  </motion.button>
                </Link>
              </>
            )}

            {/* زر الهمبرجر للموبايل - يظهر في الموبايل بس لما يكون مسجل دخول */}
            {isLoggedIn && (
              <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X className={isDark ? "text-white" : "text-gray-200"} /> : <Menu className={isDark ? "text-white" : "text-gray-200"} />}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* خط امتلاء الهيدر */}
      <div className="h-0.5 bg-purple-500/20 relative overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-500 to-purple-400"
          style={{ width: `${scrollProgress}%` }}
          transition={{ type: "spring", stiffness: 30, damping: 20 }}
        />
      </div>

      {/* قائمة الموبايل المنسدلة */}
      {mobileMenuOpen && isLoggedIn && (
        <div className={`md:hidden py-4 px-4 ${isDark ? "bg-black/90 backdrop-blur-xl border-t border-purple-500/20" : "bg-gray-800/90 backdrop-blur-xl border-t border-purple-400/20"}`}>
          <div className="flex flex-col items-center gap-3">
            <Link to="/dashboard/student/profile" className="w-full" onClick={() => setMobileMenuOpen(false)}>
              <button className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full text-base font-medium bg-purple-600/20 border border-purple-500/30 text-purple-400">
                <User className="w-5 h-5" />
                <span>ملف المستخدم</span>
              </button>
            </Link>
            <Link to="/dashboard/student/redeem" className="w-full" onClick={() => setMobileMenuOpen(false)}>
              <button className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full text-base font-medium bg-purple-600/20 border border-purple-500/30 text-purple-400">
                <Gift className="w-5 h-5" />
                <span>شحن كود</span>
              </button>
            </Link>
            <Link to="/dashboard/student/courses" className="w-full" onClick={() => setMobileMenuOpen(false)}>
              <button className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full text-base font-medium bg-purple-600/20 border border-purple-500/30 text-purple-400">
                <BookOpen className="w-5 h-5" />
                <span>كورساتي</span>
              </button>
            </Link>
            <Link to="/dashboard/student/exams" className="w-full" onClick={() => setMobileMenuOpen(false)}>
              <button className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full text-base font-medium bg-purple-600/20 border border-purple-500/30 text-purple-400">
                <FileText className="w-5 h-5" />
                <span>الامتحانات</span>
              </button>
            </Link>
            <Link to="/dashboard/student/assignments" className="w-full" onClick={() => setMobileMenuOpen(false)}>
              <button className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full text-base font-medium bg-purple-600/20 border border-purple-500/30 text-purple-400">
                <Clipboard className="w-5 h-5" />
                <span>الواجبات</span>
              </button>
            </Link>
            <Link to="/dashboard/student/payments" className="w-full" onClick={() => setMobileMenuOpen(false)}>
              <button className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full text-base font-medium bg-purple-600/20 border border-purple-500/30 text-purple-400">
                <CreditCard className="w-5 h-5" />
                <span>المدفوعات</span>
              </button>
            </Link>
            <button className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full text-base font-medium bg-red-500/20 border border-red-500/30 text-red-400">
              <LogOut className="w-5 h-5" />
              <span>تسجيل الخروج</span>
            </button>
          </div>
        </div>
      )}

      {/* نافذة الإشعارات المنبثقة */}
      {showNotification && isLoggedIn && !notificationRead && (
        <div className="fixed top-20 right-4 z-50 max-w-sm w-full animate-slideDown">
          <div className="bg-gray-900/95 backdrop-blur-xl border border-purple-500/30 rounded-2xl shadow-2xl shadow-purple-500/20 p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                  <Bell className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-white font-semibold">📢 إشعار جديد</p>
                  <p className="text-gray-400 text-sm">تم إضافة كورس جديد: "المراجعة النهائية في الفيزياء"</p>
                </div>
              </div>
              <button onClick={() => setShowNotification(false)} className="text-gray-400 hover:text-white flex-shrink-0">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-3 flex gap-2">
              <button 
                onClick={() => handleNotificationAction('view')}
                className="flex-1 py-2 rounded-xl bg-purple-600 text-white text-sm hover:bg-purple-700 transition"
              >
                عرض
              </button>
              <button 
                onClick={() => handleNotificationAction('read')}
                className="px-4 py-2 rounded-xl border border-purple-500/30 text-gray-400 text-sm hover:bg-purple-500/10 transition"
              >
                تمت القراءة
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
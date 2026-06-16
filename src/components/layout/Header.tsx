import { useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";
import { Sun, Moon, Menu, X, UserPlus, LogIn } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface HeaderProps {
  isDark: boolean;
  setIsDark: (value: boolean) => void;
}

function Header({ isDark, setIsDark }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange((value) => {
      setScrollProgress(value * 100);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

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

          {/* أزرار الديسكتوب */}
          <div className="hidden md:flex items-center gap-4">
            <Link to="/signup">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-base font-medium transition-all ${location.pathname === "/signup" ? (isDark ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30" : "bg-purple-500 text-white shadow-lg shadow-purple-400/30") : isDark ? "bg-transparent border border-purple-500 text-purple-400 hover:bg-purple-500/20" : "bg-transparent border border-purple-400 text-purple-300 hover:bg-purple-400/20"}`}
              >
                <UserPlus size={18} />
                <span>إنشاء حساب</span>
              </motion.button>
            </Link>
            <Link to="/login">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-base font-medium transition-all ${location.pathname === "/login" ? (isDark ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30" : "bg-purple-500 text-white shadow-lg shadow-purple-400/30") : isDark ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30 hover:bg-purple-700" : "bg-purple-500 text-white shadow-lg shadow-purple-400/30 hover:bg-purple-600"}`}
              >
                <LogIn size={18} />
                <span>تسجيل دخول</span>
              </motion.button>
            </Link>
          </div>

          {/* زر الهمبرجر للموبايل */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className={isDark ? "text-white" : "text-gray-200"} /> : <Menu className={isDark ? "text-white" : "text-gray-200"} />}
          </button>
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
      {mobileMenuOpen && (
        <div className={`md:hidden py-4 px-4 ${isDark ? "bg-black/90 backdrop-blur-xl border-t border-purple-500/20" : "bg-gray-800/90 backdrop-blur-xl border-t border-purple-400/20"}`}>
          <div className="flex flex-col items-center gap-3">
            <Link to="/signup" className="w-full" onClick={() => setMobileMenuOpen(false)}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full text-base font-medium transition-all ${location.pathname === "/signup" ? (isDark ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30" : "bg-purple-500 text-white shadow-lg shadow-purple-400/30") : isDark ? "bg-transparent border border-purple-500 text-purple-400 hover:bg-purple-500/20" : "bg-transparent border border-purple-400 text-purple-300 hover:bg-purple-400/20"}`}
              >
                <UserPlus size={18} />
                <span>إنشاء حساب</span>
              </motion.button>
            </Link>
            <Link to="/login" className="w-full" onClick={() => setMobileMenuOpen(false)}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full text-base font-medium transition-all ${location.pathname === "/login" ? (isDark ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30" : "bg-purple-500 text-white shadow-lg shadow-purple-400/30") : isDark ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30 hover:bg-purple-700" : "bg-purple-500 text-white shadow-lg shadow-purple-400/30 hover:bg-purple-600"}`}
              >
                <LogIn size={18} />
                <span>تسجيل دخول</span>
              </motion.button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
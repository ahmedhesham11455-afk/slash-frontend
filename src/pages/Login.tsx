import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Phone, Lock, LogIn, ShieldCheck, User, Key } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import loginImage from "../assets/images/login-side.png";
import loginIcon from "../assets/icons/login-icon.svg";

function Login() {
  const [isDark, setIsDark] = useState(true);
  const [userType, setUserType] = useState<"online" | "center">("online");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    phone: "",
    centerId: "",
    centerIdConfirm: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userType === "center") {
      console.log("دخول طالب سنتر:", { centerId: formData.centerId });
    } else {
      console.log("دخول طالب أونلاين:", { phone: formData.phone, password: formData.password });
    }
  };

  const [stars] = useState(() => {
    const newStars = [];
    for (let i = 0; i < 40; i++) {
      newStars.push({
        id: i,
        left: Math.random() * 100 + "%",
        top: Math.random() * 100 + "%",
        size: Math.random() * 2 + 1 + "px",
        duration: Math.random() * 3 + 2,
      });
    }
    return newStars;
  });

  const lightModeColors = {
    bg: "bg-gray-800",
    text: "text-gray-100",
    textSecondary: "text-gray-300",
    border: "border-purple-400/30",
  };

  const darkModeColors = {
    bg: "bg-black",
    text: "text-white",
    textSecondary: "text-gray-300",
    border: "border-purple-500/30",
  };

  const colors = isDark ? darkModeColors : lightModeColors;

  return (
    <div className={`relative min-h-screen overflow-x-hidden transition-colors duration-500 ${colors.bg}`}>
      
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{ left: star.left, top: star.top, width: star.size, height: star.size }}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: star.duration, repeat: Infinity }}
          />
        ))}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-purple-900/10 to-transparent">
          <svg viewBox="0 0 1440 200" className="absolute bottom-0 w-full">
            <path d="M0,200 L0,100 Q180,20 360,80 Q540,0 720,60 Q900,20 1080,80 Q1260,0 1440,60 L1440,200 Z" fill="rgba(168,85,247,0.05)" />
          </svg>
        </div>
      </div>

      <Header isDark={isDark} setIsDark={setIsDark} />

      <div className="h-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          
          {/* الصورة + الأيقونة - تظهر على كل الشاشات */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center justify-center h-full space-y-6"
          >
            <div className="relative w-full max-h-[350px] sm:max-h-[450px] lg:max-h-[600px] rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20" />
              <img src={loginImage} alt="تسجيل دخول" className="w-full h-full object-cover" />
            </div>

            <div className="flex flex-col items-center justify-center py-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
                className="w-20 h-20 sm:w-24 sm:h-24"
              >
                <img src={loginIcon} alt="أيقونة دخول" className="w-full h-full object-contain" />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, repeat: Infinity, repeatType: "reverse" }}
                className={`text-base sm:text-xl font-bold text-center mt-2 ${isDark ? "text-purple-300" : "text-purple-400"}`}
              >
                🎯
                <br />
                <span className="text-lg sm:text-2xl">أهلاً بعودتك! جهز نفسك للمذاكرة</span>
              </motion.p>
            </div>
          </motion.div>

          {/* الفورم */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 mb-4">
                <LogIn className="w-4 h-4 text-purple-400" />
                <span className="text-purple-400 text-sm">مرحباً بك</span>
              </div>
              <h1 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-2 ${colors.text}`}>تسجيل الدخول</h1>
              <p className={`text-sm sm:text-base ${colors.textSecondary}`}>ادخل على حسابك بإدخال رقم الهاتف و كلمة المرور المسجل بهم من قبل</p>
            </motion.div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {/* كبسولة تبديل نوع المستخدم */}
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 p-1 rounded-xl bg-purple-500/10 border border-purple-500/30">
                <button
                  type="button"
                  onClick={() => setUserType("online")}
                  className={`w-full sm:flex-1 py-2.5 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                    userType === "online"
                      ? isDark ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30" : "bg-purple-500 text-white shadow-lg shadow-purple-400/30"
                      : isDark ? "text-gray-400 hover:text-white" : "text-gray-400 hover:text-gray-200"
                  }`}
                >
                  <User size={18} />
                  <span className="font-medium text-sm sm:text-base">طالب أونلاين</span>
                </button>
                <button
                  type="button"
                  onClick={() => setUserType("center")}
                  className={`w-full sm:flex-1 py-2.5 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                    userType === "center"
                      ? isDark ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30" : "bg-purple-500 text-white shadow-lg shadow-purple-400/30"
                      : isDark ? "text-gray-400 hover:text-white" : "text-gray-400 hover:text-gray-200"
                  }`}
                >
                  <ShieldCheck size={18} />
                  <span className="font-medium text-sm sm:text-base">طالب سنتر</span>
                </button>
              </div>

              {/* باقي الفورم زي ما هو */}
              {userType === "online" && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>رقم الهاتف</label>
                  <div className="relative">
                    <Phone className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="0123456789"
                      className={`w-full p-3.5 pr-12 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                      required={userType === "online"}
                    />
                  </div>
                  <div className="mt-4">
                    <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>كلمة السر</label>
                    <div className="relative">
                      <Lock className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="••••••••"
                        className={`w-full p-3.5 pr-12 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                        required={userType === "online"}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300 transition"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {userType === "center" && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="space-y-4">
                  <div>
                    <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>ID</label>
                    <div className="relative">
                      <Key className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                      <input
                        type="text"
                        name="centerId"
                        value={formData.centerId}
                        onChange={handleChange}
                        placeholder="أدخل ID الخاص بك"
                        className={`w-full p-3.5 pr-12 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                        required={userType === "center"}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>إعادة كتابة ID</label>
                    <div className="relative">
                      <Key className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                      <input
                        type="text"
                        name="centerIdConfirm"
                        value={formData.centerIdConfirm}
                        onChange={handleChange}
                        placeholder="أعد كتابة ID"
                        className={`w-full p-3.5 pr-12 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                        required={userType === "center"}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300"
              >
                {userType === "center" ? "دخول 🚀" : "تسجيل الدخول 🚀"}
              </motion.button>

              <div className="text-center mt-4">
                <p className={isDark ? "text-gray-400" : "text-gray-300"}>
                  لا يوجد لديك حساب؟{" "}
                  <Link to="/signup" className="text-purple-400 hover:text-purple-300 font-semibold transition">
                    انشئ حسابك الآن !
                  </Link>
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      <Footer isDark={isDark} />
    </div>
  );
}

export default Login;
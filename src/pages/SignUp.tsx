import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, User, Mail, Phone, Lock, UserPlus, School, BookOpen, MapPin, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

// استيراد الصور
import signupImage from "../assets/images/signup-side.png";
import animationIcon from "../assets/icons/animation-icon.svg";

function SignUp() {
  const [isDark, setIsDark] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    parentPhone: "",
    governorate: "",
    grade: "",
    section: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("بيانات التسجيل:", formData);
  };

  const generateEmail = () => {
    const random = Math.floor(Math.random() * 10000);
    setFormData({ ...formData, email: `student${random}@slash.com` });
  };

  const governorates = [
    "القاهرة", "الإسكندرية", "الجيزة", "الشرقية", "الدقهلية", "البحيرة",
    "القليوبية", "المنيا", "الغربية", "سوهاج", "أسيوط", "بنى سويف",
    "كفر الشيخ", "الفيوم", "الأقصر", "أسوان", "دمياط", "الإسماعيلية",
    "بورسعيد", "السويس", "قنا", "شمال سيناء", "جنوب سيناء", "الوادي الجديد",
    "مرسى مطروح", "البحر الأحمر", "المنوفية", "الأقصر الجديدة"
  ];

  const [stars] = useState(() => {
    const newStars = [];
    for (let i = 0; i < 60; i++) {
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
      
      {/* الخلفية الفضائية */}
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
          
          {/* ===== الجهة اليمنى: الصورة + الأيقونة (تظهر على كل الشاشات) ===== */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center justify-center h-full space-y-6"
          >
            {/* الصورة - حجم متجاوب */}
            <div className="relative w-full max-h-[300px] sm:max-h-[400px] lg:max-h-[550px] rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20" />
              <img src={signupImage} alt="تسجيل حساب" className="w-full h-full object-cover" />
            </div>

            {/* الأيقونة + الجملة التحفيزية */}
            <div className="flex flex-col items-center justify-center py-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
                className="w-20 h-20 sm:w-24 sm:h-24"
              >
                <img src={animationIcon} alt="أيقونة متحركة" className="w-full h-full object-contain" />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, repeat: Infinity, repeatType: "reverse" }}
                className={`text-base sm:text-xl font-bold text-center mt-2 ${isDark ? "text-purple-300" : "text-purple-400"}`}
              >
                🚀
                <br />
                <span className="text-lg sm:text-2xl">انطلق نحو النجاح</span>
              </motion.p>
            </div>
          </motion.div>

          {/* ===== الجهة اليسرى: الفورم ===== */}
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
                <UserPlus className="w-4 h-4 text-purple-400" />
                <span className="text-purple-400 text-sm">انضم إلينا</span>
              </div>
              <h1 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-2 ${colors.text}`}>انشئ حسابك الآن</h1>
              <p className={`text-sm sm:text-base ${colors.textSecondary}`}>ادخل بياناتك بشكل صحيح للحصول علي افضل تجربة داخل الموقع</p>
            </motion.div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* الاسم الأول + الاسم الأخير */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الاسم الأول</label>
                  <div className="relative">
                    <User className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="أحمد"
                      className={`w-full p-3.5 pr-12 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الاسم الأخير</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="محمد"
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                    required
                  />
                </div>
              </div>

              {/* رقم الهاتف */}
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>رقم الهاتف <span className="text-purple-400 text-xs">(اللي هتسجل بيه دخول)</span></label>
                <div className="relative">
                  <Phone className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="0123456789"
                    className={`w-full p-3.5 pr-12 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                    required
                  />
                </div>
              </div>

              {/* رقم ولي الأمر */}
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>رقم هاتف ولي الأمر</label>
                <div className="relative">
                  <Phone className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                  <input
                    type="tel"
                    name="parentPhone"
                    value={formData.parentPhone}
                    onChange={handleChange}
                    placeholder="0123456789"
                    className={`w-full p-3.5 pr-12 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
              </div>

              {/* المحافظة + الصف */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>محافظتك</label>
                  <div className="relative">
                    <MapPin className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                    <select
                      name="governorate"
                      value={formData.governorate}
                      onChange={handleChange}
                      className={`w-full p-3.5 pr-12 rounded-xl border appearance-none ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"} focus:border-purple-500 focus:outline-none transition-all`}
                      required
                    >
                      <option value="" className={isDark ? "bg-gray-900" : "bg-gray-700"}>اختر محافظتك</option>
                      {governorates.map((gov) => (
                        <option key={gov} value={gov} className={isDark ? "bg-gray-900" : "bg-gray-700"}>{gov}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الصف الدراسي</label>
                  <div className="relative">
                    <School className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                    <select
                      name="grade"
                      value={formData.grade}
                      onChange={handleChange}
                      className={`w-full p-3.5 pr-12 rounded-xl border appearance-none ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"} focus:border-purple-500 focus:outline-none transition-all`}
                      required
                    >
                      <option value="" className={isDark ? "bg-gray-900" : "bg-gray-700"}>اختر الصف</option>
                      <option value="1" className={isDark ? "bg-gray-900" : "bg-gray-700"}>الصف الأول الثانوي</option>
                      <option value="2" className={isDark ? "bg-gray-900" : "bg-gray-700"}>الصف الثاني الثانوي</option>
                      <option value="3" className={isDark ? "bg-gray-900" : "bg-gray-700"}>الصف الثالث الثانوي</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* الشعبة */}
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الشعبة الدراسية</label>
                <div className="relative">
                  <BookOpen className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                  <select
                    name="section"
                    value={formData.section}
                    onChange={handleChange}
                    className={`w-full p-3.5 pr-12 rounded-xl border appearance-none ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"} focus:border-purple-500 focus:outline-none transition-all`}
                    required
                  >
                    <option value="" className={isDark ? "bg-gray-900" : "bg-gray-700"}>اختر الشعبة</option>
                    <option value="science" className={isDark ? "bg-gray-900" : "bg-gray-700"}>علمي علوم</option>
                    <option value="math" className={isDark ? "bg-gray-900" : "bg-gray-700"}>علمي رياضة</option>
                    <option value="literary" className={isDark ? "bg-gray-900" : "bg-gray-700"}>أدبي</option>
                  </select>
                </div>
              </div>

              {/* البريد الإلكتروني + توليد */}
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>البريد الإلكتروني</label>
                <div className="flex gap-3">
                  <div className="relative flex-1">
                    <Mail className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="student@email.com"
                      className={`w-full p-3.5 pr-12 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                      required
                    />
                  </div>
                  <button
                    type="button"
                    onClick={generateEmail}
                    className={`px-5 py-3.5 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap ${isDark ? "bg-purple-600/20 border border-purple-500/30 text-purple-400 hover:bg-purple-600/30" : "bg-purple-400/20 border border-purple-400/30 text-purple-300 hover:bg-purple-400/30"}`}
                  >
                    <RefreshCw size={18} />
                    <span className="text-sm hidden sm:inline">توليد تلقائي</span>
                  </button>
                </div>
              </div>

              {/* كلمة السر + تأكيد */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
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
                      required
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
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>تأكيد كلمة السر</label>
                  <div className="relative">
                    <Lock className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="••••••••"
                      className={`w-full p-3.5 pr-12 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300 transition"
                    >
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300"
              >
                انشئ الحساب ! 🚀
              </motion.button>

              <div className="text-center mt-4">
                <p className={isDark ? "text-gray-400" : "text-gray-300"}>
                  يوجد لديك حساب بالفعل؟{" "}
                  <Link to="/login" className="text-purple-400 hover:text-purple-300 font-semibold transition">
                    ادخل إلى حسابك الآن !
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

export default SignUp;
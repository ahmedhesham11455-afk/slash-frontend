import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Sparkles, Star, TrendingUp, Award, Clock, CheckCircle, Filter, Search } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

// بيانات الباقات
const packagesData = [
  {
    id: 1,
    title: "باقة العلمي علوم",
    description: "باقة شاملة لطلاب علمي علوم تشمل جميع المواد الأساسية",
    price: 999,
    oldPrice: 1499,
    discount: "33%",
    subjects: 6,
    duration: "6 شهور",
    level: "متقدم",
    icon: "🔬",
    popular: true,
    bgColor: "from-purple-500/20 to-pink-500/20",
    borderColor: "border-purple-500/50",
    features: [
      "6 مواد دراسية",
      "فيديوهات تعليمية عالية الجودة",
      "امتحانات وتقييمات",
      "شهادة معتمدة",
      "دعم فني 24/7",
      "مراجعات نهائية"
    ]
  },
  {
    id: 2,
    title: "باقة الأدبي",
    description: "باقة شاملة لطلاب الأدبي تشمل جميع المواد الأدبية",
    price: 799,
    oldPrice: 1199,
    discount: "33%",
    subjects: 4,
    duration: "6 شهور",
    level: "متقدم",
    icon: "📖",
    popular: false,
    bgColor: "from-blue-500/20 to-cyan-500/20",
    borderColor: "border-blue-500/50",
    features: [
      "4 مواد دراسية",
      "فيديوهات تعليمية عالية الجودة",
      "امتحانات وتقييمات",
      "شهادة معتمدة",
      "دعم فني 24/7"
    ]
  },
  {
    id: 3,
    title: "باقة علمي رياضة",
    description: "باقة شاملة لطلاب علمي رياضة تشمل الرياضيات والفيزياء",
    price: 899,
    oldPrice: 1299,
    discount: "30%",
    subjects: 5,
    duration: "6 شهور",
    level: "متقدم",
    icon: "⚡",
    popular: false,
    bgColor: "from-green-500/20 to-emerald-500/20",
    borderColor: "border-green-500/50",
    features: [
      "5 مواد دراسية",
      "فيديوهات تعليمية عالية الجودة",
      "امتحانات وتقييمات",
      "شهادة معتمدة",
      "دعم فني 24/7"
    ]
  },
  {
    id: 4,
    title: "باقة الشامل السنوية",
    description: "باقة شاملة لكل المواد ولكل الصفوف لمدة عام كامل",
    price: 1999,
    oldPrice: 2999,
    discount: "33%",
    subjects: 12,
    duration: "12 شهر",
    level: "شامل",
    icon: "🌟",
    popular: true,
    bgColor: "from-yellow-500/20 to-orange-500/20",
    borderColor: "border-yellow-500/50",
    features: [
      "12 مواد دراسية",
      "فيديوهات تعليمية عالية الجودة",
      "امتحانات وتقييمات",
      "شهادة معتمدة",
      "دعم فني 24/7",
      "مراجعات نهائية",
      "كورسات إضافية مجانية"
    ]
  },
  {
    id: 5,
    title: "باقة المواد الأساسية",
    description: "باقة تشمل المواد الأساسية للصف الثالث الثانوي",
    price: 499,
    oldPrice: 699,
    discount: "28%",
    subjects: 3,
    duration: "3 شهور",
    level: "مبتدئ",
    icon: "📚",
    popular: false,
    bgColor: "from-red-500/20 to-rose-500/20",
    borderColor: "border-red-500/50",
    features: [
      "3 مواد دراسية",
      "فيديوهات تعليمية",
      "امتحانات وتقييمات",
      "شهادة معتمدة"
    ]
  },
  {
    id: 6,
    title: "باقة شهرية",
    description: "باقة مرنة تتيح لك الاختيار بحرية لمدة شهر",
    price: 299,
    oldPrice: 399,
    discount: "25%",
    subjects: 8,
    duration: "شهر",
    level: "مرن",
    icon: "🎯",
    popular: false,
    bgColor: "from-indigo-500/20 to-purple-500/20",
    borderColor: "border-indigo-500/50",
    features: [
      "8 مواد دراسية",
      "فيديوهات تعليمية",
      "امتحانات وتقييمات",
      "شهادة معتمدة",
      "دعم فني 24/7"
    ]
  }
];

function Packages() {
  const [isDark, setIsDark] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterLevel, setFilterLevel] = useState("الكل");

  // فلترة الباقات
  const filteredPackages = packagesData.filter(pkg => {
    const matchesSearch = pkg.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          pkg.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = filterLevel === "الكل" || pkg.level === filterLevel;
    return matchesSearch && matchesLevel;
  });

  const lightModeColors = {
    bg: "bg-gray-800",
    text: "text-gray-100",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-400/30",
    glass: "bg-white/30 backdrop-blur-xl",
    price: "text-purple-600",
    cardBg: "bg-white/95",
  };

  const darkModeColors = {
    bg: "bg-black",
    text: "text-white",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-500/30",
    glass: "bg-purple-500/10 backdrop-blur-xl",
    price: "text-purple-400",
    cardBg: "bg-slate-950/95",
  };

  const colors = isDark ? darkModeColors : lightModeColors;

  return (
    <div className={`relative min-h-screen overflow-x-hidden transition-colors duration-500 ${colors.bg} rtl`} dir="rtl">
      
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/5 to-transparent" />
      </div>

      <Header isDark={isDark} setIsDark={setIsDark} />

      <div className="h-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* العنوان */}
        <div className="mb-8 text-center">
          <h1 className={`text-4xl md:text-5xl font-bold mb-3 ${colors.text}`}>
            🎁 الباقات
          </h1>
          <p className={`text-lg ${colors.textMuted}`}>
            اختر الباقة المناسبة لك واستمتع بخصومات مميزة
          </p>
        </div>

        {/* شريط البحث والفلاتر */}
        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <div className="flex-1 min-w-[200px] max-w-md">
            <div className="relative">
              <Search className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
              <input
                type="text"
                placeholder="ابحث عن باقة..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full p-3.5 pr-12 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
              />
            </div>
          </div>

          <select
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value)}
            className={`p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"} focus:border-purple-500 focus:outline-none transition-all`}
          >
            <option>الكل</option>
            <option>متقدم</option>
            <option>مبتدئ</option>
            <option>شامل</option>
            <option>مرن</option>
          </select>

          <button 
            onClick={() => {
              setSearchTerm("");
              setFilterLevel("الكل");
            }}
            className="px-6 py-3.5 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-500/20 transition"
          >
            مسح الكل
          </button>
        </div>

        <div className={`text-sm mb-6 ${colors.textMuted}`}>
          عرض {filteredPackages.length} باقة
        </div>

        {/* شبكة الباقات */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPackages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`group relative rounded-2xl border-2 ${pkg.borderColor} ${colors.glass} overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/20`}
            >
              {/* خلفية متدرجة */}
              <div className={`absolute inset-0 bg-gradient-to-br ${pkg.bgColor} opacity-50`} />
              
              <div className="relative z-10 p-6">
                {/* الأيقونة والشعبية */}
                <div className="flex items-start justify-between mb-4">
                  <div className="text-5xl">{pkg.icon}</div>
                  {pkg.popular && (
                    <div className={`px-3 py-1 rounded-full text-xs font-semibold ${isDark ? "bg-yellow-500/20 text-yellow-400" : "bg-yellow-200 text-yellow-700"}`}>
                      <Star className="w-3 h-3 inline ml-1 fill-yellow-500" />
                      الأكثر طلباً
                    </div>
                  )}
                </div>

                {/* العنوان والوصف */}
                <h3 className={`text-xl font-bold mb-2 ${colors.text}`}>
                  {pkg.title}
                </h3>
                <p className={`text-sm ${colors.textMuted} mb-4 line-clamp-2`}>
                  {pkg.description}
                </p>

                {/* المميزات */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {pkg.features.slice(0, 3).map((feature, i) => (
                    <span key={i} className={`px-2 py-1 rounded-full text-xs ${isDark ? "bg-purple-500/20 text-purple-400" : "bg-purple-200 text-purple-700"}`}>
                      <CheckCircle className="w-3 h-3 inline ml-1" />
                      {feature}
                    </span>
                  ))}
                  {pkg.features.length > 3 && (
                    <span className={`px-2 py-1 rounded-full text-xs ${colors.textMuted}`}>
                      +{pkg.features.length - 3} مميزات
                    </span>
                  )}
                </div>

                {/* التفاصيل */}
                <div className="flex flex-wrap gap-4 mb-4 text-sm">
                  <div className={`flex items-center gap-1 ${colors.textMuted}`}>
                    <BookOpen className="w-4 h-4 text-purple-400" />
                    <span>{pkg.subjects} مواد</span>
                  </div>
                  <div className={`flex items-center gap-1 ${colors.textMuted}`}>
                    <Clock className="w-4 h-4 text-purple-400" />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className={`flex items-center gap-1 ${colors.textMuted}`}>
                    <TrendingUp className="w-4 h-4 text-purple-400" />
                    <span>{pkg.level}</span>
                  </div>
                </div>

                {/* السعر */}
                <div className="mb-4">
                  <div className="flex items-center gap-3">
                    <span className={`text-3xl font-bold ${colors.price}`}>
                      {pkg.price} جنيه
                    </span>
                    <span className={`text-sm ${colors.textMuted} line-through`}>
                      {pkg.oldPrice} جنيه
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${isDark ? "bg-green-500/20 text-green-400" : "bg-green-200 text-green-700"}`}>
                      خصم {pkg.discount}
                    </span>
                  </div>
                </div>

                {/* زر الاشتراك */}
                <Link to={`/checkout?package=${pkg.id}`}>
                  <button className={`w-full py-3 rounded-xl font-bold transition-all shadow-lg shadow-purple-500/30 hover:scale-105 ${
                    pkg.popular 
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700"
                      : isDark 
                        ? "bg-purple-600/20 border border-purple-500/50 text-purple-400 hover:bg-purple-600/30"
                        : "bg-purple-200/50 border border-purple-400/50 text-purple-700 hover:bg-purple-200/70"
                  }`}>
                    اشترك الآن 🚀
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredPackages.length === 0 && (
          <div className={`text-center py-16 ${colors.textMuted}`}>
            <p className="text-2xl mb-4">🎯</p>
            <p className="text-lg">لا توجد باقات تطابق بحثك</p>
          </div>
        )}
      </div>

      <Footer isDark={isDark} />
    </div>
  );
}

export default Packages;
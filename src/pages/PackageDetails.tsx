import { useState } from "react";
import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import { 
  Star, Users, Calendar, Clock, BookOpen, 
  CheckCircle, ChevronRight, ArrowRight,
  CreditCard, Smartphone, Banknote, ShieldCheck,
  Upload, Copy, Check, AlertCircle, Zap, Building
} from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function PackageDetails() {
  const { packageId } = useParams();
  const [isDark, setIsDark] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState("fawry");
  const [isCopied, setIsCopied] = useState(false);
  const [transferNumber, setTransferNumber] = useState("");
  const [receiptFile, setReceiptFile] = useState<File | null>(null);

  // ✅ بيانات الباقات (مؤقتة)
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
      icon: "🔬",
      image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=400&fit=crop",
      features: [
        "6 مواد دراسية (رياضيات، فيزياء، كيمياء، أحياء، لغة عربية، لغة إنجليزية)",
        "فيديوهات تعليمية عالية الجودة",
        "امتحانات وتقييمات دورية",
        "شهادة معتمدة عند الإكمال",
        "مراجعات نهائية قبل الامتحانات",
        "دعم فني 24/7"
      ],
      courses: [
        { id: 1, name: "الرياضيات", icon: "📐", lessons: 45 },
        { id: 2, name: "الفيزياء", icon: "⚡", lessons: 38 },
        { id: 3, name: "الكيمياء", icon: "🧪", lessons: 35 },
        { id: 4, name: "الأحياء", icon: "🔬", lessons: 30 },
        { id: 5, name: "اللغة العربية", icon: "📖", lessons: 40 },
        { id: 6, name: "اللغة الإنجليزية", icon: "🇬🇧", lessons: 42 },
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
      icon: "📖",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop",
      features: [
        "4 مواد دراسية (لغة عربية، لغة إنجليزية، تاريخ، جغرافيا)",
        "فيديوهات تعليمية عالية الجودة",
        "امتحانات وتقييمات دورية",
        "شهادة معتمدة عند الإكمال"
      ],
      courses: [
        { id: 7, name: "اللغة العربية", icon: "📖", lessons: 40 },
        { id: 8, name: "اللغة الإنجليزية", icon: "🇬🇧", lessons: 42 },
        { id: 9, name: "التاريخ", icon: "🏛️", lessons: 35 },
        { id: 10, name: "الجغرافيا", icon: "🌍", lessons: 32 },
      ]
    },
    {
      id: 3,
      title: "باقة الشامل السنوية",
      description: "باقة شاملة لكل المواد ولمدة عام كامل",
      price: 1999,
      oldPrice: 2999,
      discount: "33%",
      subjects: 12,
      duration: "12 شهر",
      icon: "🌟",
      image: "https://images.unsplash.com/photo-1588072432836-f100ac4a6a1d?w=600&h=400&fit=crop",
      features: [
        "12 مادة دراسية (جميع المواد)",
        "فيديوهات تعليمية عالية الجودة",
        "امتحانات وتقييمات دورية",
        "شهادة معتمدة عند الإكمال",
        "مراجعات نهائية",
        "كورسات إضافية مجانية"
      ],
      courses: [
        { id: 1, name: "الرياضيات", icon: "📐", lessons: 45 },
        { id: 2, name: "الفيزياء", icon: "⚡", lessons: 38 },
        { id: 3, name: "الكيمياء", icon: "🧪", lessons: 35 },
        { id: 4, name: "الأحياء", icon: "🔬", lessons: 30 },
        { id: 5, name: "اللغة العربية", icon: "📖", lessons: 40 },
        { id: 6, name: "اللغة الإنجليزية", icon: "🇬🇧", lessons: 42 },
        { id: 9, name: "التاريخ", icon: "🏛️", lessons: 35 },
        { id: 10, name: "الجغرافيا", icon: "🌍", lessons: 32 },
      ]
    }
  ];

  // ✅ البحث عن الباقة باستخدام packageId
  const pkg = packagesData.find(p => p.id === Number(packageId));

  // ✅ لو الباقة مش موجودة
  if (!pkg) {
    return (
      <div className={`min-h-screen ${isDark ? "bg-black" : "bg-gray-50"} flex items-center justify-center`}>
        <div className="text-center">
          <h1 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>الباقة غير موجودة</h1>
          <Link to="/packages">
            <button className="mt-4 px-6 py-2 rounded-xl bg-purple-600 text-white hover:bg-purple-700 transition">
              العودة للباقات
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const lightModeColors = {
    bg: "bg-gray-800",
    text: "text-gray-100",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-400/30",
    glass: "bg-white/30 backdrop-blur-xl",
    cardBg: "bg-white/95",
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
    price: "text-purple-400",
  };

  const colors = isDark ? darkModeColors : lightModeColors;

  return (
    <div className={`relative min-h-screen overflow-x-hidden transition-colors duration-500 ${colors.bg} rtl`} dir="rtl">
      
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
          {/* العودة للباقات */}
          <Link to="/packages">
            <button className={`flex items-center gap-2 text-sm ${colors.textMuted} hover:text-purple-400 transition-colors mb-4`}>
              <ArrowRight className="w-4 h-4" />
              <span>العودة للباقات</span>
            </button>
          </Link>

          {/* ✅ محتوى الباقة */}
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* العمود الأيسر: تفاصيل الباقة */}
            <div className="lg:col-span-2">
              {/* رأس الباقة */}
              <div className="flex items-center gap-4 mb-6">
                <div className="text-6xl">{pkg.icon}</div>
                <div>
                  <h1 className={`text-3xl font-bold ${colors.text}`}>{pkg.title}</h1>
                  <p className={`text-sm ${colors.textMuted}`}>{pkg.description}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className={`text-sm ${colors.textMuted}`}>📚 {pkg.subjects} مواد</span>
                    <span className={`text-sm ${colors.textMuted}`}>⏱️ {pkg.duration}</span>
                    <span className={`text-sm ${isDark ? "text-green-400" : "text-green-600"}`}>⭐ خصم {pkg.discount}</span>
                  </div>
                </div>
              </div>

              {/* صورة الباقة */}
              <div className="relative rounded-xl overflow-hidden mb-6">
                <img src={pkg.image} alt={pkg.title} className="w-full h-64 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>

              {/* المميزات */}
              <div className={`p-4 rounded-xl ${colors.glass} border ${colors.border} mb-6`}>
                <h3 className={`text-lg font-bold mb-4 ${colors.text}`}>✨ مميزات الباقة</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {pkg.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <span className={`text-sm ${colors.textMuted}`}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* الكورسات في الباقة */}
              <div className={`p-4 rounded-xl ${colors.glass} border ${colors.border}`}>
                <h3 className={`text-lg font-bold mb-4 ${colors.text}`}>📚 الكورسات في الباقة</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {pkg.courses.map((course) => (
                    <div key={course.id} className={`p-3 rounded-xl ${colors.glass} border ${colors.border}`}>
                      <div className="text-3xl">{course.icon}</div>
                      <p className={`text-sm font-medium ${colors.text}`}>{course.name}</p>
                      <p className={`text-xs ${colors.textMuted}`}>{course.lessons} درس</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* العمود الأيمن: بطاقة الدفع */}
            <div className="lg:col-span-1">
              <div className={`sticky top-24 rounded-2xl border ${colors.border} ${colors.glass} p-6`}>
                <h3 className={`text-lg font-bold mb-4 ${colors.text}`}>💳 اشتراك الباقة</h3>

                {/* السعر */}
                <div className="mb-4">
                  <div className="flex items-center gap-3">
                    <span className={`text-3xl font-bold ${colors.price}`}>{pkg.price} جنيه</span>
                    <span className={`text-sm ${colors.textMuted} line-through`}>{pkg.oldPrice} جنيه</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${isDark ? "bg-green-500/20 text-green-400" : "bg-green-200 text-green-700"}`}>
                      خصم {pkg.discount}
                    </span>
                  </div>
                </div>

                {/* طرق الدفع */}
                <div className="space-y-3 mb-4">
                  <p className={`text-sm font-medium ${colors.text}`}>اختر طريقة الدفع</p>
                  
                  <button
                    onClick={() => setPaymentMethod("fawry")}
                    className={`w-full p-3 rounded-xl border transition-all flex items-center gap-3 ${
                      paymentMethod === "fawry" 
                        ? "border-purple-500 bg-purple-500/10" 
                        : colors.border
                    }`}
                  >
                    <Zap className={`w-5 h-5 ${paymentMethod === "fawry" ? "text-purple-400" : colors.textMuted}`} />
                    <span className={paymentMethod === "fawry" ? colors.text : colors.textMuted}>دفع فوري</span>
                    {paymentMethod === "fawry" && <CheckCircle className="w-4 h-4 text-purple-400 mr-auto" />}
                  </button>

                  <button
                    onClick={() => setPaymentMethod("instapay")}
                    className={`w-full p-3 rounded-xl border transition-all flex items-center gap-3 ${
                      paymentMethod === "instapay" 
                        ? "border-purple-500 bg-purple-500/10" 
                        : colors.border
                    }`}
                  >
                    <Banknote className={`w-5 h-5 ${paymentMethod === "instapay" ? "text-purple-400" : colors.textMuted}`} />
                    <span className={paymentMethod === "instapay" ? colors.text : colors.textMuted}>إنستا باي</span>
                    {paymentMethod === "instapay" && <CheckCircle className="w-4 h-4 text-purple-400 mr-auto" />}
                  </button>

                  <button
                    onClick={() => setPaymentMethod("bank")}
                    className={`w-full p-3 rounded-xl border transition-all flex items-center gap-3 ${
                      paymentMethod === "bank" 
                        ? "border-purple-500 bg-purple-500/10" 
                        : colors.border
                    }`}
                  >
                    <Building className={`w-5 h-5 ${paymentMethod === "bank" ? "text-purple-400" : colors.textMuted}`} />
                    <span className={paymentMethod === "bank" ? colors.text : colors.textMuted}>تحويل بنكي</span>
                    {paymentMethod === "bank" && <CheckCircle className="w-4 h-4 text-purple-400 mr-auto" />}
                  </button>
                </div>

                {/* تفاصيل الدفع حسب الطريقة */}
                {paymentMethod === "fawry" && (
                  <div className={`p-3 rounded-xl ${colors.glass} border ${colors.border} mb-4`}>
                    <p className={`text-sm ${colors.textMuted}`}>سيتم توجيهك لتطبيق فوري لإتمام الدفع</p>
                    <button className="w-full mt-3 py-2 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700 transition">
                      الدفع عبر فوري 🚀
                    </button>
                  </div>
                )}

                {paymentMethod === "instapay" && (
                  <div className={`p-3 rounded-xl ${colors.glass} border ${colors.border} mb-4`}>
                    <p className={`text-sm ${colors.textMuted}`}>أدخل بريدك الإلكتروني المرتبط بـ إنستا باي</p>
                    <input
                      type="email"
                      placeholder="email@example.com"
                      className={`w-full mt-2 p-2.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:outline-none focus:border-purple-500`}
                    />
                    <button className="w-full mt-3 py-2 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700 transition">
                      الدفع عبر إنستا باي 🚀
                    </button>
                  </div>
                )}

                {paymentMethod === "bank" && (
                  <div className={`p-3 rounded-xl ${colors.glass} border ${colors.border} mb-4`}>
                    <p className={`text-sm font-medium ${colors.text}`}>بيانات التحويل البنكي</p>
                    <div className="space-y-2 mt-2 text-sm">
                      <div className="flex justify-between">
                        <span className={colors.textMuted}>البنك:</span>
                        <span className={colors.text}>البنك الأهلي المصري</span>
                      </div>
                      <div className="flex justify-between">
                        <span className={colors.textMuted}>اسم الحساب:</span>
                        <span className={colors.text}>SLASH Platform</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className={colors.textMuted}>رقم الحساب:</span>
                        <div className="flex items-center gap-2">
                          <span className={colors.text}>01028571502</span>
                          <button onClick={() => handleCopy("01028571502")} className="text-purple-400 hover:text-purple-300">
                            {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3">
                      <p className={`text-sm ${colors.textMuted}`}>رقم المحول منه</p>
                      <input
                        type="text"
                        placeholder="رقم الحساب المحول منه"
                        value={transferNumber}
                        onChange={(e) => setTransferNumber(e.target.value)}
                        className={`w-full mt-1 p-2.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:outline-none focus:border-purple-500`}
                      />
                    </div>
                    <div className="mt-3">
                      <p className={`text-sm ${colors.textMuted}`}>إيصال التحويل (صورة)</p>
                      <div className={`mt-1 border-2 border-dashed ${colors.border} rounded-xl p-4 text-center hover:border-purple-500 transition cursor-pointer`}>
                        <Upload className="w-6 h-6 text-purple-400 mx-auto mb-1" />
                        <p className={`text-xs ${colors.textMuted}`}>اضغط لرفع صورة الإيصال</p>
                      </div>
                    </div>
                    <button className="w-full mt-3 py-2 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700 transition">
                      تأكيد التحويل 📤
                    </button>
                  </div>
                )}

                {/* زر الاشتراك العام */}
                <button className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30">
                  اشترك الآن 🚀
                </button>

                <p className={`text-center text-xs ${colors.textMuted} mt-3`}>
                  🔒 مدفوعات آمنة ومشفرة
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <Footer isDark={isDark} />
    </div>
  );
}

export default PackageDetails;
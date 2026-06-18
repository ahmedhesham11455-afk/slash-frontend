import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { 
  ChevronLeft, ShieldCheck, Upload, Copy, Check, 
  AlertCircle, Zap, Banknote, Wallet, Gift,
  CheckCircle, Clock
} from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function Checkout() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const type = searchParams.get('type') || 'course'; // course, package, subject
  const id = searchParams.get('id') || '1';
  
  const [isDark, setIsDark] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState("fawry");
  const [isCopied, setIsCopied] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [instapayEmail, setInstapayEmail] = useState("");
  const [wePayNumber, setWePayNumber] = useState("");

  // ✅ بيانات موحدة حسب النوع
  const getItemData = () => {
    if (type === 'package') {
      const packages = {
        1: { title: "باقة العلمي علوم", price: 999, oldPrice: 1499, icon: "🔬" },
        2: { title: "باقة الأدبي", price: 799, oldPrice: 1199, icon: "📖" },
        3: { title: "باقة الشامل السنوية", price: 1999, oldPrice: 2999, icon: "🌟" },
      };
      return packages[id as keyof typeof packages] || packages[1];
    }
    // course (افتراضي)
    return {
      title: "ليلة الامتحان في اللغة الفرنسية - مسيو السويفي ❤️",
      price: 299,
      oldPrice: 399,
      icon: "📚"
    };
  };

  const item = getItemData();
  const finalPrice = Math.round((item.price || 0) * 0.7);
  const isPackage = type === 'package';

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowReceipt(true);
    console.log("تم الدفع بنجاح");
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

  const paymentMethods = [
    { id: "fawry", label: "فوري", icon: Zap, desc: "الدفع عبر تطبيق فوري" },
    { id: "instapay", label: "إنستا باي", icon: Banknote, desc: "الدفع عبر إنستا باي" },
    { id: "wepay", label: "محفظة We Pay", icon: Wallet, desc: "الدفع عبر محفظة We Pay" },
  ];

  return (
    <div className={`relative min-h-screen overflow-x-hidden transition-colors duration-500 ${colors.bg} rtl`} dir="rtl">
      
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/5 to-transparent" />
      </div>

      <Header isDark={isDark} setIsDark={setIsDark} />

      <div className="h-24" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <Link to={isPackage ? "/packages" : "/courses"}>
          <motion.button
            whileHover={{ x: 5 }}
            className={`flex items-center gap-2 text-sm ${colors.textMuted} hover:text-purple-400 transition-colors mb-6`}
          >
            <ChevronLeft className="w-4 h-4 rotate-180" />
            <span>رجوع</span>
          </motion.button>
        </Link>

        {!showReceipt ? (
          <div className="grid lg:grid-cols-3 gap-8">
            
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-2xl border ${colors.border} ${colors.glass} p-6 sm:p-8`}
              >
                <h1 className={`text-2xl sm:text-3xl font-bold mb-2 ${colors.text}`}>
                  💳 إتمام الدفع
                </h1>
                <p className={`text-sm ${colors.textMuted} mb-6`}>
                  اختر طريقة الدفع المناسبة لك
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className={`block text-sm font-medium mb-3 ${colors.textSecondary}`}>
                      اختر طريقة الدفع
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {paymentMethods.map((method) => (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setPaymentMethod(method.id)}
                          className={`p-4 rounded-xl border-2 transition-all ${
                            paymentMethod === method.id
                              ? "border-purple-500 bg-purple-500/10 shadow-lg shadow-purple-500/20"
                              : colors.border
                          }`}
                        >
                          <div className="flex flex-col items-center gap-2">
                            <method.icon className={`w-8 h-8 ${paymentMethod === method.id ? "text-purple-400" : colors.textMuted}`} />
                            <span className={`text-sm font-bold ${paymentMethod === method.id ? colors.text : colors.textMuted}`}>
                              {method.label}
                            </span>
                            <span className={`text-xs ${colors.textMuted}`}>{method.desc}</span>
                            {paymentMethod === method.id && (
                              <CheckCircle className="w-4 h-4 text-green-400" />
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {paymentMethod === "fawry" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-4 rounded-xl border ${colors.border} ${colors.glass}`}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <ShieldCheck className="w-5 h-5 text-green-400" />
                        <span className={`text-sm ${colors.text}`}>سيتم توجيهك لتطبيق فوري لإتمام الدفع</span>
                      </div>
                      <div className={`flex items-center gap-3 text-sm ${colors.textMuted}`}>
                        <Clock className="w-4 h-4" />
                        <span>سيتم تأكيد الدفع خلال دقائق</span>
                      </div>
                      <button
                        type="submit"
                        className="w-full mt-3 py-3 rounded-xl bg-purple-600 text-white font-bold hover:bg-purple-700 transition flex items-center justify-center gap-2"
                      >
                        <Zap className="w-5 h-5" />
                        الدفع عبر فوري
                      </button>
                    </motion.div>
                  )}

                  {paymentMethod === "instapay" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-4 rounded-xl border ${colors.border} ${colors.glass}`}
                    >
                      <p className={`text-sm ${colors.textMuted} mb-3`}>
                        أدخل بريدك الإلكتروني المرتبط بـ إنستا باي
                      </p>
                      <input
                        type="email"
                        value={instapayEmail}
                        onChange={(e) => setInstapayEmail(e.target.value)}
                        placeholder="email@example.com"
                        className={`w-full p-3 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:outline-none focus:border-purple-500 transition`}
                        required
                      />
                      <button
                        type="submit"
                        className="w-full mt-3 py-3 rounded-xl bg-purple-600 text-white font-bold hover:bg-purple-700 transition flex items-center justify-center gap-2"
                      >
                        <Banknote className="w-5 h-5" />
                        الدفع عبر إنستا باي
                      </button>
                    </motion.div>
                  )}

                  {paymentMethod === "wepay" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-4 rounded-xl border ${colors.border} ${colors.glass}`}
                    >
                      <p className={`text-sm ${colors.textMuted} mb-3`}>
                        أدخل رقم محفظة We Pay الخاصة بك
                      </p>
                      <input
                        type="text"
                        value={wePayNumber}
                        onChange={(e) => setWePayNumber(e.target.value)}
                        placeholder="01028571502"
                        className={`w-full p-3 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:outline-none focus:border-purple-500 transition`}
                        required
                      />
                      <div className={`mt-3 p-3 rounded-xl ${isDark ? "bg-yellow-500/10 border border-yellow-500/20" : "bg-yellow-100/50 border border-yellow-200"} flex items-center gap-2`}>
                        <AlertCircle className="w-4 h-4 text-yellow-500 flex-shrink-0" />
                        <p className={`text-xs ${colors.textMuted}`}>سيتم خصم المبلغ من محفظة We Pay الخاصة بك</p>
                      </div>
                      <button
                        type="submit"
                        className="w-full mt-3 py-3 rounded-xl bg-purple-600 text-white font-bold hover:bg-purple-700 transition flex items-center justify-center gap-2"
                      >
                        <Wallet className="w-5 h-5" />
                        الدفع عبر محفظة We Pay
                      </button>
                    </motion.div>
                  )}

                  <div className={`p-4 rounded-xl border ${colors.border}`}>
                    <div className="flex items-center gap-2 mb-2">
                      <Gift className="w-5 h-5 text-purple-400" />
                      <span className={`text-sm font-medium ${colors.text}`}>أضف كود خصم</span>
                    </div>
                    <div className="flex gap-3">
                      <input
                        type="text"
                        placeholder="أدخل الكود"
                        className={`flex-1 p-3 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:outline-none focus:border-purple-500 transition`}
                      />
                      <button
                        type="button"
                        className="px-4 py-3 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition"
                      >
                        تطبيق
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg transition-all hover:scale-105 shadow-lg shadow-purple-500/30"
                  >
                    تأكيد الدفع 🚀
                  </button>
                </form>
              </motion.div>
            </div>

            {/* ملخص الطلب */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`sticky top-24 rounded-2xl border ${colors.border} ${colors.glass} p-6 shadow-xl`}
              >
                <h3 className={`text-lg font-bold mb-4 ${colors.text}`}>📋 ملخص الطلب</h3>
                
                <div className="space-y-3 text-sm">
                  <div>
                    <p className={`text-sm ${colors.textMuted}`}>
                      {isPackage ? 'الباقة' : 'الكورس'}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{item.icon}</span>
                      <p className={`font-medium ${colors.text}`}>{item.title}</p>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className={colors.textMuted}>السعر</span>
                    <span className={colors.text}>{item.price} جنيه</span>
                  </div>
                  {item.oldPrice && (
                    <div className="flex justify-between text-green-400">
                      <span>الخصم</span>
                      <span>- {item.price - finalPrice} جنيه</span>
                    </div>
                  )}
                  <div className={`border-t ${colors.border} pt-3`}>
                    <div className="flex justify-between">
                      <span className={`font-bold ${colors.text}`}>الإجمالي</span>
                      <span className={`text-xl font-bold ${colors.price}`}>
                        {finalPrice} جنيه
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2 text-xs text-green-400">
                    <ShieldCheck className="w-4 h-4" />
                    <span>مدفوعات آمنة ومشفرة</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        ) : (
          <div className={`max-w-2xl mx-auto text-center py-12`}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <div className="w-24 h-24 mx-auto rounded-full bg-green-500/20 flex items-center justify-center mb-6">
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>
            </motion.div>
            <h2 className={`text-3xl font-bold mb-3 ${colors.text}`}>تم الدفع بنجاح! 🎉</h2>
            <p className={`${colors.textMuted} mb-6`}>
              تم تأكيد اشتراكك في {isPackage ? 'الباقة' : 'الكورس'}، يمكنك الآن البدء في المذاكرة
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to={isPackage ? "/packages" : "/courses"}>
                <button className="px-6 py-3 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700 transition">
                  العودة
                </button>
              </Link>
              <Link to="/">
                <button className={`px-6 py-3 rounded-xl border ${colors.border} ${colors.text} font-semibold hover:bg-purple-500/10 transition`}>
                  العودة للرئيسية
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>

      <Footer isDark={isDark} />
    </div>
  );
}

export default Checkout;
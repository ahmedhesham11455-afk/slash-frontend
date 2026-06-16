import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, CreditCard, ShieldCheck, Wallet, 
  Smartphone, CheckCircle, Lock, Gift,
  Banknote, Clock, Building, Send, Copy, Check,
  Zap, ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function Checkout() {
  const [isDark, setIsDark] = useState(true);
  const [paymentType, setPaymentType] = useState<"instant" | "transfer">("instant");
  const [paymentMethod, setPaymentMethod] = useState("fawry");
  const [couponCode, setCouponCode] = useState("");
  const [isCouponApplied, setIsCouponApplied] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const courseData = {
    id: 1,
    title: "ليلة الامتحان في اللغة الفرنسية - مسيو السويفي ❤️",
    price: 299,
    discount: 100,
    finalPrice: 199,
  };

  const handleApplyCoupon = () => {
    if (couponCode === "SLASH50") {
      setIsCouponApplied(true);
    } else {
      alert("كود الخصم غير صحيح");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // محاكاة معالجة الدفع
    setTimeout(() => {
      setIsProcessing(false);
      setShowReceipt(true);
      console.log("تم الدفع بنجاح");
    }, 2000);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s/g, "").replace(/(.{4})/g, "$1 ").trim();
    return v;
  };

  const lightModeColors = {
    bg: "bg-gray-800",
    text: "text-gray-100",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-400/30",
    glass: "bg-white/30 backdrop-blur-xl",
    glassHover: "hover:bg-white/40",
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
    glassHover: "hover:bg-purple-500/20",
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

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/course/1">
          <motion.button
            whileHover={{ x: 5 }}
            className={`flex items-center gap-2 text-sm ${colors.textMuted} hover:text-purple-400 transition-colors mb-6`}
          >
            <ChevronLeft className="w-4 h-4 rotate-180" />
            <span>رجوع إلى الكورس</span>
          </motion.button>
        </Link>

        {!showReceipt ? (
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* نموذج الدفع */}
            <div className="lg:col-span-2">
              <div className={`rounded-2xl border ${colors.border} ${colors.glass} p-6`}>
                <h1 className={`text-2xl md:text-3xl font-bold mb-2 ${colors.text}`}>
                  💳 إتمام الدفع
                </h1>
                <p className={`text-sm ${colors.textMuted} mb-6`}>
                  اختر طريقة الدفع المناسبة لك
                </p>

                {/* اختيار نوع الدفع */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <button
                    onClick={() => setPaymentType("instant")}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      paymentType === "instant"
                        ? "border-purple-500 bg-purple-500/10 shadow-lg shadow-purple-500/20"
                        : colors.border
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Zap className={`w-5 h-5 ${paymentType === "instant" ? "text-purple-400" : colors.textMuted}`} />
                      <div className="text-right">
                        <p className={`text-sm font-bold ${paymentType === "instant" ? colors.text : colors.textMuted}`}>
                          دفع فوري
                        </p>
                        <p className={`text-xs ${colors.textMuted}`}>بطاقة / فوري</p>
                      </div>
                    </div>
                  </button>
                  <button
                    onClick={() => setPaymentType("transfer")}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      paymentType === "transfer"
                        ? "border-purple-500 bg-purple-500/10 shadow-lg shadow-purple-500/20"
                        : colors.border
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Clock className={`w-5 h-5 ${paymentType === "transfer" ? "text-purple-400" : colors.textMuted}`} />
                      <div className="text-right">
                        <p className={`text-sm font-bold ${paymentType === "transfer" ? colors.text : colors.textMuted}`}>
                          تحويل كاش
                        </p>
                        <p className={`text-xs ${colors.textMuted}`}>تفعيل يدوي</p>
                      </div>
                    </div>
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* طرق الدفع الفوري */}
                  {paymentType === "instant" && (
                    <div>
                      <label className={`block text-sm font-medium mb-3 ${colors.textSecondary}`}>
                        اختر طريقة الدفع
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { id: "fawry", label: "فوري", icon: Zap },
                          { id: "card", label: "بطاقة ائتمان", icon: CreditCard },
                          { id: "vodafone", label: "فودافون كاش", icon: Smartphone },
                          { id: "instapay", label: "إنستا باي", icon: Banknote },
                        ].map((method) => (
                          <button
                            key={method.id}
                            type="button"
                            onClick={() => setPaymentMethod(method.id)}
                            className={`p-3 rounded-xl border transition-all ${
                              paymentMethod === method.id
                                ? "border-purple-500 bg-purple-500/10 shadow-lg shadow-purple-500/20"
                                : `${colors.border} ${colors.glassHover}`
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <method.icon className={`w-5 h-5 ${paymentMethod === method.id ? "text-purple-400" : colors.textMuted}`} />
                              <span className={`text-sm font-medium ${paymentMethod === method.id ? colors.text : colors.textMuted}`}>
                                {method.label}
                              </span>
                              {paymentMethod === method.id && (
                                <CheckCircle className="w-4 h-4 text-green-400 mr-auto" />
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* تفاصيل الدفع الفوري */}
                  {paymentType === "instant" && paymentMethod === "fawry" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-4 rounded-xl border ${colors.border}`}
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
                        type="button"
                        className="w-full mt-3 py-3 rounded-xl bg-purple-600 text-white font-bold hover:bg-purple-700 transition flex items-center justify-center gap-2"
                        onClick={handleSubmit}
                      >
                        <Send className="w-5 h-5" />
                        الدفع عبر فوري
                      </button>
                    </motion.div>
                  )}

                  {paymentType === "instant" && paymentMethod === "card" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>
                          رقم البطاقة
                        </label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                          className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>
                            تاريخ الانتهاء
                          </label>
                          <input
                            type="text"
                            value={expiryDate}
                            onChange={(e) => setExpiryDate(e.target.value)}
                            placeholder="MM/YY"
                            maxLength={5}
                            className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                            required
                          />
                        </div>
                        <div>
                          <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>
                            CVV
                          </label>
                          <input
                            type="text"
                            value={cvv}
                            onChange={(e) => setCvv(e.target.value)}
                            placeholder="123"
                            maxLength={4}
                            className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>
                          اسم صاحب البطاقة
                        </label>
                        <input
                          type="text"
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                          placeholder="Ahmed Mohamed"
                          className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                          required
                        />
                      </div>
                    </motion.div>
                  )}

                  {paymentType === "instant" && (paymentMethod === "vodafone" || paymentMethod === "instapay") && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>
                        {paymentMethod === "vodafone" ? "رقم الهاتف" : "البريد الإلكتروني"}
                      </label>
                      <input
                        type={paymentMethod === "vodafone" ? "tel" : "email"}
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder={paymentMethod === "vodafone" ? "0123456789" : "email@example.com"}
                        className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                        required
                      />
                    </motion.div>
                  )}

                  {/* التحويل الكاش */}
                  {paymentType === "transfer" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div className={`p-4 rounded-xl border ${colors.border}`}>
                        <h3 className={`text-sm font-bold mb-3 ${colors.text}`}>بيانات التحويل</h3>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between">
                            <span className={colors.textMuted}>البنك:</span>
                            <span className={colors.text}>البنك الأهلي المصري</span>
                          </div>
                          <div className="flex justify-between">
                            <span className={colors.textMuted}>اسم الحساب:</span>
                            <span className={colors.text}>SLASH Platform</span>
                          </div>
                          <div className="flex justify-between">
                            <span className={colors.textMuted}>رقم الحساب:</span>
                            <span className={colors.text}>1234567890</span>
                          </div>
                          <div className="flex justify-between">
                            <span className={colors.textMuted}>المبلغ:</span>
                            <span className={`font-bold ${colors.price}`}>{courseData.finalPrice} جنيه</span>
                          </div>
                        </div>
                      </div>

                      <div className={`p-4 rounded-xl border ${colors.border}`}>
                        <h3 className={`text-sm font-bold mb-3 ${colors.text}`}>طرق التحويل</h3>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { id: "vodafone", label: "فودافون كاش", icon: Smartphone },
                            { id: "orange", label: "أورنج كاش", icon: Smartphone },
                            { id: "bank", label: "تحويل بنكي", icon: Building },
                          ].map((method) => (
                            <button
                              key={method.id}
                              type="button"
                              onClick={() => setPaymentMethod(method.id)}
                              className={`p-3 rounded-xl border transition-all ${
                                paymentMethod === method.id
                                  ? "border-purple-500 bg-purple-500/10"
                                  : colors.border
                              }`}
                            >
                              <div className="flex items-center gap-2">
                                <method.icon className={`w-4 h-4 ${paymentMethod === method.id ? "text-purple-400" : colors.textMuted}`} />
                                <span className={`text-xs ${paymentMethod === method.id ? colors.text : colors.textMuted}`}>
                                  {method.label}
                                </span>
                              </div>
                            </button>
                          ))}
                        </div>
                        <div className="mt-3">
                          <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>
                            رقم المحفظة / الحساب
                          </label>
                          <input
                            type="text"
                            placeholder="0123456789"
                            className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                            required
                          />
                        </div>
                        <div className="mt-3">
                          <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>
                            إيصال التحويل (صورة)
                          </label>
                          <div className={`border-2 border-dashed ${colors.border} rounded-xl p-6 text-center hover:border-purple-500 transition cursor-pointer`}>
                            <Upload className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                            <p className={`text-sm ${colors.textMuted}`}>اضغط لرفع صورة الإيصال</p>
                            <p className={`text-xs ${colors.textMuted}`}>jpg, png, pdf</p>
                          </div>
                        </div>
                      </div>

                      <div className={`p-4 rounded-xl border ${colors.border} bg-yellow-500/10`}>
                        <p className={`text-sm ${colors.textMuted} flex items-center gap-2`}>
                          <Clock className="w-4 h-4 text-yellow-500" />
                          سيتم تفعيل اشتراكك خلال 24 ساعة بعد تأكيد التحويل
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* كود الخصم */}
                  <div className={`p-4 rounded-xl border ${colors.border}`}>
                    <div className="flex items-center gap-2 mb-2">
                      <Gift className="w-5 h-5 text-purple-400" />
                      <span className={`text-sm font-medium ${colors.text}`}>أضف كود خصم</span>
                    </div>
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="أدخل الكود"
                        className={`flex-1 p-3 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                      />
                      <button
                        type="button"
                        onClick={handleApplyCoupon}
                        className="px-4 py-3 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition"
                      >
                        تطبيق
                      </button>
                    </div>
                    {isCouponApplied && (
                      <p className={`text-sm text-green-400 mt-2 flex items-center gap-2`}>
                        <CheckCircle className="w-4 h-4" />
                        تم تطبيق الخصم بنجاح
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className={`w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg transition-all ${
                      isProcessing ? "opacity-50 cursor-not-allowed" : "hover:scale-105 shadow-lg shadow-purple-500/30"
                    }`}
                  >
                    {isProcessing ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        جاري معالجة الدفع...
                      </span>
                    ) : (
                      "تأكيد الدفع 🚀"
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* ملخص الطلب */}
            <div>
              <div className={`sticky top-24 rounded-2xl border ${colors.border} ${colors.glass} p-6 shadow-xl`}>
                <h3 className={`text-lg font-bold mb-4 ${colors.text}`}>📋 ملخص الطلب</h3>
                
                <div className="space-y-3 text-sm">
                  <div>
                    <p className={`text-sm ${colors.textMuted}`}>الكورس</p>
                    <p className={`font-medium ${colors.text}`}>{courseData.title}</p>
                  </div>
                  <div className="flex justify-between">
                    <span className={colors.textMuted}>السعر</span>
                    <span className={colors.text}>{courseData.price} جنيه</span>
                  </div>
                  {isCouponApplied && (
                    <div className="flex justify-between text-green-400">
                      <span>الخصم</span>
                      <span>- {courseData.discount} جنيه</span>
                    </div>
                  )}
                  <div className={`border-t ${colors.border} pt-3`}>
                    <div className="flex justify-between">
                      <span className={`font-bold ${colors.text}`}>الإجمالي</span>
                      <span className={`text-xl font-bold ${colors.price}`}>
                        {isCouponApplied ? courseData.finalPrice : courseData.price} جنيه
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
              </div>
            </div>
          </div>
        ) : (
          // صفحة نجاح الدفع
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
              {paymentType === "instant" 
                ? "تم تأكيد اشتراكك في الكورس، يمكنك الآن البدء في المذاكرة"
                : "تم استلام طلب التحويل الخاص بك، سيتم تفعيل اشتراكك خلال 24 ساعة"
              }
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to={`/course/${courseData.id}`}>
                <button className="px-6 py-3 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700 transition">
                  الذهاب للكورس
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
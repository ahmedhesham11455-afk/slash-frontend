import { useState } from "react";
import { motion } from "framer-motion";
import { Gift, Check, Copy } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function StudentRedeem() {
  const [isDark, setIsDark] = useState(true);
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });
  const [copied, setCopied] = useState(false);

  const redeemHistory = [
    { id: 1, code: "SLASH-2025-001", type: "كورس", value: "المراجعة النهائية في الفيزياء", date: "15/06/2025", status: "success" },
    { id: 2, code: "SLASH-2025-002", type: "حصه", value: "حصة مجانية في الرياضيات", date: "10/06/2025", status: "success" },
    { id: 3, code: "SLASH-2025-003", type: "خصم", value: "خصم 50 جنيه", date: "05/06/2025", status: "pending" },
  ];

  const handleRedeem = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResult({ type: null, message: '' });

    setTimeout(() => {
      if (code.length === 4) {
        setResult({ type: 'success', message: '✅ تم شحن الكود بنجاح! تم إضافة 50 جنيه إلى محفظتك.' });
      } else {
        setResult({ type: 'error', message: '❌ الكود غير صحيح. يرجى التأكد من الكود والمحاولة مرة أخرى.' });
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lightModeColors = {
    bg: "bg-gray-800",
    text: "text-gray-100",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-400/30",
    glass: "bg-white/30 backdrop-blur-xl",
    input: "bg-gray-200",
  };

  const darkModeColors = {
    bg: "bg-black",
    text: "text-white",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-500/30",
    glass: "bg-purple-500/10 backdrop-blur-xl",
    input: "bg-gray-800",
  };

  const colors = isDark ? darkModeColors : lightModeColors;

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
          <div className="text-right mb-6">
            <div className="flex items-center justify-end gap-3 mb-2">
              <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>شحن كود</h1>
              <Gift className="w-8 h-8 text-purple-400" />
            </div>
            <p className={`text-sm ${colors.textMuted}`}>أدخل الكود الخاص بك لشحن الرصيد أو تفعيل كورس</p>
          </div>

          {/* نموذج شحن الكود */}
          <form onSubmit={handleRedeem} className="mb-8">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="أدخل الكود (مثال: SLASH-2025)"
                className={`flex-1 p-3 sm:p-4 rounded-xl border text-right ${colors.border} ${colors.input} text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition`}
                maxLength={15}
                required
              />
              <button
                type="submit"
                disabled={isLoading}
                className={`px-6 sm:px-8 py-3 sm:py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold transition-all ${
                  isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 shadow-lg shadow-purple-500/30'
                }`}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    جاري التحقق...
                  </span>
                ) : (
                  'شحن 🚀'
                )}
              </button>
            </div>

            {result.type && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-4 p-4 rounded-xl text-right ${
                  result.type === 'success' 
                    ? 'bg-green-500/10 border border-green-500/30 text-green-400' 
                    : 'bg-red-500/10 border border-red-500/30 text-red-400'
                }`}
              >
                {result.message}
              </motion.div>
            )}

            <div className="mt-4 p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-right">
              <p className="text-purple-400 text-sm">📌 الكود يتكون من 8-15 حرف أو رقم</p>
              <p className="text-gray-500 text-xs mt-1">مثال: SLASH-2025-001</p>
            </div>
          </form>

          {/* تاريخ الشحن */}
          <div className="text-right">
            <h2 className={`text-lg font-bold mb-4 ${colors.text}`}>📜 تاريخ الشحن</h2>
            <div className="space-y-3">
              {redeemHistory.map((item) => (
                <div key={item.id} className={`p-4 rounded-xl border ${colors.border} ${colors.glass}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        item.type === 'كورس' ? 'bg-blue-500/20' :
                        item.type === 'حصه' ? 'bg-green-500/20' : 'bg-yellow-500/20'
                      }`}>
                        {item.type === 'كورس' ? '📚' : item.type === 'حصه' ? '📖' : '💰'}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className={`text-sm font-medium ${colors.text}`}>{item.value}</p>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            item.type === 'كورس' ? 'bg-blue-500/20 text-blue-400' :
                            item.type === 'حصه' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {item.type}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs ${colors.textMuted}`}>{item.date}</span>
                          <button
                            onClick={() => handleCopyCode(item.code)}
                            className="flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300 transition"
                          >
                            {copied ? (
                              <>
                                <Check className="w-3 h-3" />
                                <span>تم النسخ</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>نسخ الكود</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                    <div>
                      <span className={`text-xs px-3 py-1 rounded-full ${
                        item.status === 'success' 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {item.status === 'success' ? '✅ مفعل' : '⏳ قيد المراجعة'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <Footer isDark={isDark} />
    </div>
  );
}

export default StudentRedeem;
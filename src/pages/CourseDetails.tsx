import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Video, ClipboardCheck, BookOpen, 
  ChevronLeft, ChevronDown, Calendar, Clock, 
   Play, File, Download, Lock, ShoppingCart, Wallet, ShieldCheck
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

// صور وهمية
const courseImages = [
  "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&h=400&fit=crop",
];

function CourseDetails() {
  const [isDark, setIsDark] = useState(true);
  const [expandedWeeks, setExpandedWeeks] = useState<number[]>([0]);
  const [expandedItems, setExpandedItems] = useState<number[]>([]);
  const { id } = useParams();
  const isLoggedIn = false;

  const courseData = {
    id: 1,
    title: "ليلة الامتحان في اللغة الفرنسية - مسيو السويفي ❤️",
    description: "كورس شامل للمراجعة النهائية في اللغة الفرنسية للصف الثالث الثانوي، يشمل جميع أجزاء المنهج مع تدريبات وامتحانات.",
    image: courseImages[0],
    stats: {
      videos: 12,
      exams: 5,
      assignments: 8,
      files: 15,
    },
    price: "299",
    discountPrice: "199",
    createdAt: "01/06/2025",
    endDate: "30/06/2025",
    teacher: "مسيو السويفي",
    weeks: [
      {
        id: 1,
        title: "ليلة الامتحان في اللغة الفرنسية - مسيو السويفي ❤️",
        description: "محاضرتين (شرح + حل)",
        items: [
          {
            id: 1,
            type: "video",
            title: "ليلة الامتحان في اللغة الفرنسية (الجزء الاول) ❤️",
            description: "ليلة الامتحان في اللغة الفرنسية (الجزء الاول) ❤️ - مسيو السويفي",
            teacher: "مسيو السويفي",
            duration: "200 دقيقة",
            views: 0,
            totalTime: "0 دقيقة",
            isLocked: false,
          },
          {
            id: 2,
            type: "video",
            title: "ليلة الامتحان في اللغة الفرنسية (الجزء التاني) ❤️",
            description: "ليلة الامتحان في اللغة الفرنسية (الجزء التاني) ❤️ - مسيو السويفي",
            teacher: "مسيو السويفي",
            duration: "180 دقيقة",
            views: 0,
            totalTime: "0 دقيقة",
            isLocked: false,
          },
          {
            id: 3,
            type: "file",
            title: "ملزمة كلمات ليلة امتحان اللغة الفرنسية - مسيو السويفي ❤️",
            description: "ملزمة كلمات ليلة امتحان اللغة الفرنسية - مسيو السويفي ❤️",
            fileType: "PDF",
          },
          {
            id: 4,
            type: "file",
            title: "ملزمة الجزء التاني من ليلة امتحان اللغة الفرنسية - مسيو السويفي ❤️",
            description: "ملزمة الجزء التاني من ليلة امتحان اللغة الفرنسية - مسيو السويفي ❤️",
            fileType: "PDF",
          },
          {
            id: 5,
            type: "file",
            title: "ملزمة الجزء الاول من ليلة امتحان اللغة الفرنسية - مسيو السويفي ❤️",
            description: "ملزمة الجزء الاول من ليلة امتحان اللغة الفرنسية - مسيو السويفي ❤️",
            fileType: "PDF",
          },
        ]
      },
      {
        id: 2,
        title: "المراجعة النهائية في اللغة الفرنسية",
        description: "مراجعة شاملة لكل المنهج",
        items: [
          {
            id: 6,
            type: "video",
            title: "مراجعة ليلة الامتحان - الجزء الثالث",
            description: "مراجعة ليلة الامتحان في اللغة الفرنسية - الجزء الثالث",
            teacher: "مسيو السويفي",
            duration: "150 دقيقة",
            views: 0,
            totalTime: "0 دقيقة",
            isLocked: true,
          },
          {
            id: 7,
            type: "file",
            title: "ملزمة المراجعة النهائية",
            description: "ملزمة شاملة للمراجعة النهائية في اللغة الفرنسية",
            fileType: "PDF",
          },
        ]
      }
    ]
  };

  const toggleWeek = (weekId: number) => {
    setExpandedWeeks(prev => 
      prev.includes(weekId) 
        ? prev.filter(id => id !== weekId)
        : [...prev, weekId]
    );
  };

  const toggleItem = (itemId: number) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* رجوع */}
        <Link to="/courses">
          <motion.button
            whileHover={{ x: 5 }}
            className={`flex items-center gap-2 text-sm ${colors.textMuted} hover:text-purple-400 transition-colors mb-6`}
          >
            <ChevronLeft className="w-4 h-4 rotate-180" />
            <span>رجوع إلى الكورسات</span>
          </motion.button>
        </Link>

        {/* الهيرو: صورتين جنب بعض */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          
          {/* الجانب الأيمن (RTL): الصورة + بطاقة الاشتراك */}
          <div className="order-1 space-y-4">
            {/* الصورة */}
            <div className="relative rounded-2xl overflow-hidden">
              <img 
                src={courseData.image} 
                alt={courseData.title} 
                className="w-full h-[300px] lg:h-[350px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </div>

            {/* بطاقة الاشتراك - تحت الصورة */}
            <div className={`rounded-2xl border ${colors.border} ${colors.glass} p-6`}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className={`text-3xl font-bold ${colors.price}`}>{courseData.discountPrice}</span>
                  <span className={`text-sm ${colors.textMuted} line-through mr-2`}>{courseData.price}</span>
                  <span className={`text-sm ${colors.textMuted}`}>جنيه</span>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-semibold ${isDark ? "bg-green-500/20 text-green-400" : "bg-green-200 text-green-700"}`}>
                  خصم 33%
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className={`flex items-center gap-3 text-sm ${colors.textMuted}`}>
                  <ShieldCheck className="w-4 h-4 text-green-400" />
                  <span>ضمان استرداد الأموال لمدة 7 أيام</span>
                </div>
                <div className={`flex items-center gap-3 text-sm ${colors.textMuted}`}>
                  <Wallet className="w-4 h-4 text-purple-400" />
                  <span>طرق دفع متعددة (بطاقة، محفظة، فودافون كاش)</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Link to="/checkout">
                  <button className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2">
                    <ShoppingCart className="w-5 h-5" />
                    اشترك الآن
                  </button>
                </Link>
                <button className={`w-full py-3.5 rounded-xl border ${colors.border} ${colors.text} font-semibold hover:bg-purple-500/10 transition`}>
                  تجربة مجانية
                </button>
              </div>

              <p className={`text-center text-xs ${colors.textMuted} mt-4`}>
                🔒 اشتراك آمن • يمكنك الإلغاء في أي وقت
              </p>
            </div>
          </div>

          {/* الجانب الأيسر (RTL): المحتوى */}
          <div className="order-2">
            <div className={`rounded-2xl border ${colors.border} ${colors.glass} p-6`}>
              {/* الإحصائيات */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className={`flex items-center gap-3 p-3 rounded-xl ${colors.glass} border ${colors.border}`}>
                  <Video className="w-5 h-5 text-purple-400" />
                  <div>
                    <p className={`text-sm font-bold ${colors.text}`}>{courseData.stats.videos}</p>
                    <p className={`text-xs ${colors.textMuted}`}>فيديو</p>
                  </div>
                </div>
                <div className={`flex items-center gap-3 p-3 rounded-xl ${colors.glass} border ${colors.border}`}>
                  <ClipboardCheck className="w-5 h-5 text-purple-400" />
                  <div>
                    <p className={`text-sm font-bold ${colors.text}`}>{courseData.stats.exams}</p>
                    <p className={`text-xs ${colors.textMuted}`}>امتحان</p>
                  </div>
                </div>
                <div className={`flex items-center gap-3 p-3 rounded-xl ${colors.glass} border ${colors.border}`}>
                  <BookOpen className="w-5 h-5 text-purple-400" />
                  <div>
                    <p className={`text-sm font-bold ${colors.text}`}>{courseData.stats.assignments}</p>
                    <p className={`text-xs ${colors.textMuted}`}>واجب</p>
                  </div>
                </div>
                <div className={`flex items-center gap-3 p-3 rounded-xl ${colors.glass} border ${colors.border}`}>
                  <File className="w-5 h-5 text-purple-400" />
                  <div>
                    <p className={`text-sm font-bold ${colors.text}`}>{courseData.stats.files}</p>
                    <p className={`text-xs ${colors.textMuted}`}>ملف</p>
                  </div>
                </div>
              </div>

              {/* العنوان والوصف */}
              <h1 className={`text-2xl md:text-3xl font-bold mb-3 ${colors.text}`}>
                {courseData.title}
              </h1>
              <p className={`text-sm ${colors.textMuted} mb-6 leading-relaxed`}>
                {courseData.description}
              </p>

              {/* التواريخ */}
              <div className="flex flex-wrap gap-6 text-sm">
                <div className={`flex items-center gap-2 ${colors.textMuted}`}>
                  <Calendar className="w-4 h-4 text-purple-400" />
                  <span>تاريخ الإنشاء: {courseData.createdAt}</span>
                </div>
                <div className={`flex items-center gap-2 ${colors.textMuted}`}>
                  <Clock className="w-4 h-4 text-purple-400" />
                  <span>تاريخ الانتهاء: {courseData.endDate}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* محتوى الكورس */}
        <div className="mt-12">
          <h2 className={`text-2xl md:text-3xl font-bold mb-6 ${colors.text}`}>
            📚 محتوى الكورس
          </h2>

          <div className="space-y-4">
            {courseData.weeks.map((week) => (
              <div key={week.id} className={`rounded-2xl border ${colors.border} ${colors.glass} overflow-hidden`}>
                {/* رأس المجموعة */}
                <button
                  onClick={() => toggleWeek(week.id)}
                  className="w-full p-4 flex items-center justify-between hover:bg-purple-500/5 transition"
                >
                  <div className="text-right">
                    <h3 className={`text-lg font-bold ${colors.text}`}>
                      {week.title}
                    </h3>
                    <p className={`text-sm ${colors.textMuted}`}>
                      {week.description}
                    </p>
                  </div>
                  <motion.div
                    animate={{ rotate: expandedWeeks.includes(week.id) ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className={`w-5 h-5 ${colors.textMuted}`} />
                  </motion.div>
                </button>

                {/* محتوى المجموعة */}
                <AnimatePresence>
                  {expandedWeeks.includes(week.id) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 pt-0 space-y-3">
                        {week.items.map((item) => (
                          <div key={item.id} className={`rounded-xl border ${colors.border} ${colors.glass}`}>
                            {/* رأس العنصر */}
                            <button
                              onClick={() => {
                                if (item.type === "video" && isLoggedIn) {
                                  toggleItem(item.id);
                                } else if (item.type === "file") {
                                  toggleItem(item.id);
                                }
                              }}
                              className="w-full p-3 flex items-center justify-between hover:bg-purple-500/5 transition"
                            >
                              <div className="flex items-center gap-3">
                                {item.type === "video" ? (
                                  <Play className="w-5 h-5 text-purple-400" />
                                ) : (
                                  <File className="w-5 h-5 text-cyan-400" />
                                )}
                                <div className="text-right">
                                  <p className={`text-sm font-medium ${colors.text}`}>
                                    {item.title}
                                  </p>
                                  {item.type === "video" && (
                                    <div className="flex items-center gap-4 text-xs text-gray-500">
                                      <span>🎥 {item.duration}</span>
                                      <span>👁️ {item.views} مشاهدة</span>
                                    </div>
                                  )}
                                  {item.type === "file" && (
                                    <span className={`text-xs ${colors.textMuted}`}>
                                      📄 {item.fileType}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                {item.type === "video" && !isLoggedIn && (
                                  <Lock className="w-4 h-4 text-gray-500" />
                                )}
                                <motion.div
                                  animate={{ rotate: expandedItems.includes(item.id) ? 180 : 0 }}
                                  transition={{ duration: 0.3 }}
                                >
                                  <ChevronDown className={`w-4 h-4 ${colors.textMuted}`} />
                                </motion.div>
                              </div>
                            </button>

                            {/* تفاصيل العنصر */}
                            <AnimatePresence>
                              {expandedItems.includes(item.id) && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.3 }}
                                  className="overflow-hidden"
                                >
                                  <div className={`p-4 pt-0 border-t ${colors.border}`}>
                                    <p className={`text-sm ${colors.textMuted} leading-relaxed`}>
                                      {item.description}
                                    </p>
                                    {item.type === "video" && isLoggedIn && (
                                      <button className="mt-3 px-4 py-2 rounded-xl bg-purple-600 text-white text-sm font-semibold hover:bg-purple-700 transition">
                                        ▶️ مشاهدة الفيديو
                                      </button>
                                    )}
                                    {item.type === "file" && (
                                      <button className="mt-3 px-4 py-2 rounded-xl bg-cyan-600 text-white text-sm font-semibold hover:bg-cyan-700 transition flex items-center gap-2">
                                        <Download className="w-4 h-4" />
                                        تحميل الملف
                                      </button>
                                    )}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer isDark={isDark} />
    </div>
  );
}

export default CourseDetails;
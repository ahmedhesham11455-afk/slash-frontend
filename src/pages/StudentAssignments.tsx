import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Clipboard, CheckCircle, XCircle, Clock, 
  FileText, Download, Eye, Upload,
  Calendar, Award, AlertCircle, ChevronDown,
  Check, X, File, Link2, Send, Edit3,
  Save, RotateCcw
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function StudentAssignments() {
  const [isDark, setIsDark] = useState(true);
  const [selectedAssignment, setSelectedAssignment] = useState<number | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showSolve, setShowSolve] = useState(false);
  const [activeFilter, setActiveFilter] = useState("الكل");
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // بيانات الواجبات مع الأسئلة
  const assignments = [
    {
      id: 1,
      title: "حل مسائل الفيزياء - الفصل الأول",
      course: "المراجعة النهائية في الفيزياء",
      description: "حل جميع مسائل الفصل الأول من الكتاب المدرسي.",
      deadline: "20/06/2025",
      submittedAt: "18/06/2025",
      status: "submitted",
      grade: 85,
      feedback: "أداء ممتاز! تم حل جميع المسائل بشكل صحيح.",
      files: [{ name: "حل المسائل.pdf", size: "2.4 MB", type: "pdf" }],
      teacher: "أ. أحمد محمد",
      color: "from-purple-500/20 to-pink-500/20",
      borderColor: "border-purple-500/30",
      questions: [
        { id: 1, type: "choice", question: "ما هي وحدة قياس القوة في النظام الدولي؟", options: ["نيوتن", "جول", "واط", "باسكال"], correct: 0 },
        { id: 2, type: "choice", question: "أي من التالي يعتبر كمية متجهة؟", options: ["الكتلة", "السرعة", "الزمن", "الحجم"], correct: 1 },
        { id: 3, type: "text", question: "اذكر قانون نيوتن الثاني في الحركة.", correct: "القوة = الكتلة × التسارع" },
      ]
    },
    {
      id: 2,
      title: "تطبيقات على قواعد اللغة الفرنسية",
      course: "اللغة الفرنسية - المستوى المتقدم",
      description: "حل تمارين تطبيقية على قواعد الزمن الماضي والمضارع.",
      deadline: "22/06/2025",
      submittedAt: "",
      status: "pending",
      grade: 0,
      feedback: "",
      files: [],
      teacher: "أ. ياسمين عبدالله",
      color: "from-blue-500/20 to-cyan-500/20",
      borderColor: "border-blue-500/30",
      questions: [
        { id: 1, type: "choice", question: "ما هو الضمير المناسب للفعل 'parler' مع 'je'؟", options: ["parle", "parles", "parlent", "parlons"], correct: 0 },
        { id: 2, type: "choice", question: "أي من التالي يعتبر فعلًا في الزمن الماضي؟", options: ["je mange", "j'ai mangé", "je mangerai", "je mangeais"], correct: 1 },
        { id: 3, type: "text", question: "أكتب جملة بالفرنسية تستخدم فيها الزمن المستقبل.", correct: "" },
      ]
    },
    {
      id: 3,
      title: "كتابة مقال باللغة الإنجليزية",
      course: "الإنجليزية - استكشاف المجرات",
      description: "كتابة مقال عن رحلة إلى الفضاء (200-300 كلمة).",
      deadline: "25/06/2025",
      submittedAt: "",
      status: "pending",
      grade: 0,
      feedback: "",
      files: [],
      teacher: "أ. محمود حسين",
      color: "from-green-500/20 to-emerald-500/20",
      borderColor: "border-green-500/30",
      questions: [
        { id: 1, type: "text", question: "اكتب مقال عن رحلة إلى الفضاء (200-300 كلمة).", correct: "" },
      ]
    },
    {
      id: 4,
      title: "تحليل نص أدبي",
      course: "العربية - لغات الكون",
      description: "تحليل نص أدبي من العصر العباسي.",
      deadline: "18/06/2025",
      submittedAt: "17/06/2025",
      status: "submitted",
      grade: 78,
      feedback: "جيد، حاول التركيز على الصور البيانية.",
      files: [{ name: "تحليل النص.pdf", size: "2.1 MB", type: "pdf" }],
      teacher: "أ. نورهان علي",
      color: "from-orange-500/20 to-red-500/20",
      borderColor: "border-orange-500/30",
      questions: [
        { id: 1, type: "choice", question: "ما هو البحر الشعري المستخدم في النص؟", options: ["البحر الطويل", "البحر الكامل", "البحر الوافر", "البحر البسيط"], correct: 2 },
        { id: 2, type: "text", question: "استخرج الصور البيانية في النص.", correct: "" },
      ]
    },
  ];

  const filteredAssignments = activeFilter === "الكل" 
    ? assignments 
    : assignments.filter(a => a.status === activeFilter);

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'submitted':
        return { label: '✅ تم التسليم', className: 'bg-green-500/20 text-green-400' };
      case 'pending':
        return { label: '⏳ لم يسلم بعد', className: 'bg-yellow-500/20 text-yellow-400' };
      default:
        return { label: '📝 جديد', className: 'bg-blue-500/20 text-blue-400' };
    }
  };

  const selectedAssignmentData = assignments.find(a => a.id === selectedAssignment);

  const handleSubmitAssignment = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSolve(false);
      setShowDetails(false);
      // محاكاة نجاح التسليم
    }, 1500);
  };

  const lightModeColors = {
    bg: "bg-gray-800",
    text: "text-gray-100",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-400/30",
    glass: "bg-white/30 backdrop-blur-xl",
  };

  const darkModeColors = {
    bg: "bg-black",
    text: "text-white",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-500/30",
    glass: "bg-purple-500/10 backdrop-blur-xl",
  };

  const colors = isDark ? darkModeColors : lightModeColors;

  return (
    <div className={`relative min-h-screen overflow-x-hidden transition-colors duration-500 ${colors.bg}`}>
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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="text-right">
              <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>📋 الواجبات</h1>
              <p className={`text-sm ${colors.textMuted}`}>جميع الواجبات المطلوبة منك</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-sm ${colors.textMuted}`}>
                {assignments.filter(a => a.status === 'submitted').length} مسلم
              </span>
              <span className={`text-sm ${colors.textMuted}`}>
                {assignments.filter(a => a.status === 'pending').length} لم يسلم
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {["الكل", "submitted", "pending"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  activeFilter === filter
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30"
                    : isDark 
                      ? "bg-gray-800 text-gray-400 hover:bg-gray-700" 
                      : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                }`}
              >
                {filter === "الكل" ? "الكل" : 
                 filter === "submitted" ? "✅ مسلم" : "⏳ لم يسلم"}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredAssignments.map((assignment) => (
              <motion.div
                key={assignment.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-5 rounded-xl border ${assignment.borderColor} ${colors.glass} transition-all hover:border-purple-500`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className={`text-base sm:text-lg font-bold ${colors.text}`}>{assignment.title}</h3>
                      <span className={`text-xs px-3 py-1 rounded-full ${getStatusBadge(assignment.status).className}`}>
                        {getStatusBadge(assignment.status).label}
                      </span>
                    </div>
                    <p className={`text-sm ${colors.textMuted}`}>{assignment.course}</p>
                    <div className="flex flex-wrap gap-4 mt-2 text-xs">
                      <span className={colors.textMuted}>📅 الموعد النهائي: {assignment.deadline}</span>
                      {assignment.status === 'submitted' && (
                        <>
                          <span className={colors.textMuted}>📤 تم التسليم: {assignment.submittedAt}</span>
                          <span className={colors.text}>📊 الدرجة: {assignment.grade}%</span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {assignment.status === 'submitted' ? (
                      <button
                        onClick={() => {
                          setSelectedAssignment(assignment.id);
                          setShowDetails(true);
                        }}
                        className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all bg-purple-600 hover:bg-purple-700 text-white`}
                      >
                        <Eye className="w-4 h-4 inline ml-1" />
                        عرض التفاصيل
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setSelectedAssignment(assignment.id);
                          setShowSolve(true);
                        }}
                        className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:scale-105`}
                      >
                        <Edit3 className="w-4 h-4 inline ml-1" />
                        حل الواجب
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredAssignments.length === 0 && (
            <div className={`text-center py-12 ${colors.textMuted}`}>
              <div className="text-6xl mb-4">📭</div>
              <p className="text-lg">لا توجد واجبات في هذا التصنيف</p>
            </div>
          )}
        </motion.div>
      </div>

      {/* نافذة حل الواجب */}
      {showSolve && selectedAssignmentData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border ${colors.border} ${colors.glass} p-6 sm:p-8 ${isDark ? "bg-gray-900/95" : "bg-white/95"}`}
          >
            <button
              onClick={() => setShowSolve(false)}
              className="absolute top-4 left-4 p-2 rounded-full hover:bg-purple-500/20 transition"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>

            <div className="text-right mb-6">
              <h2 className={`text-2xl font-bold ${colors.text}`}>{selectedAssignmentData.title}</h2>
              <p className={`text-sm ${colors.textMuted}`}>{selectedAssignmentData.course}</p>
              <p className={`text-sm ${colors.textMuted}`}>📅 الموعد النهائي: {selectedAssignmentData.deadline}</p>
            </div>

            <div className="space-y-6">
              {selectedAssignmentData.questions.map((q, index) => (
                <div key={q.id} className={`p-4 rounded-xl ${colors.glass} border ${colors.border}`}>
                  <p className={`text-sm font-bold mb-3 ${colors.text}`}>
                    {index + 1}. {q.question}
                  </p>
                  
                  {q.type === 'choice' ? (
                    <div className="space-y-2">
                      {q.options.map((option, optIndex) => (
                        <label key={optIndex} className="flex items-center gap-3 p-2 rounded-lg hover:bg-purple-500/10 transition cursor-pointer">
                          <input
                            type="radio"
                            name={`question_${q.id}`}
                            value={optIndex}
                            onChange={(e) => setAnswers({...answers, [q.id]: e.target.value})}
                            className="w-4 h-4 accent-purple-500"
                          />
                          <span className={`text-sm ${colors.text}`}>{option}</span>
                        </label>
                      ))}
                    </div>
                  ) : (
                    <textarea
                      placeholder="اكتب إجابتك هنا..."
                      className={`w-full p-3 rounded-xl border ${colors.border} ${isDark ? "bg-gray-800 text-white" : "bg-gray-100 text-gray-900"} focus:outline-none focus:border-purple-500 transition min-h-[100px]`}
                      onChange={(e) => setAnswers({...answers, [q.id]: e.target.value})}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <button
                onClick={handleSubmitAssignment}
                disabled={isSubmitting}
                className={`flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold transition-all ${
                  isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 shadow-lg shadow-purple-500/30'
                }`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    جاري التسليم...
                  </span>
                ) : (
                  <>
                    <Send className="w-5 h-5 inline ml-2" />
                    تسليم الواجب
                  </>
                )}
              </button>
              <button
                onClick={() => setShowSolve(false)}
                className={`px-6 py-3 rounded-xl border ${colors.border} ${colors.text} font-semibold hover:bg-purple-500/10 transition`}
              >
                إلغاء
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* نافذة تفاصيل الواجب (بعد التسليم) */}
      {showDetails && selectedAssignmentData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border ${colors.border} ${colors.glass} p-6 sm:p-8 ${isDark ? "bg-gray-900/95" : "bg-white/95"}`}
          >
            <button
              onClick={() => setShowDetails(false)}
              className="absolute top-4 left-4 p-2 rounded-full hover:bg-purple-500/20 transition"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>

            <div className="text-right mb-6">
              <h2 className={`text-2xl font-bold ${colors.text}`}>{selectedAssignmentData.title}</h2>
              <p className={`text-sm ${colors.textMuted}`}>{selectedAssignmentData.course}</p>
            </div>

            <div className={`p-4 rounded-xl ${colors.glass} border ${colors.border} mb-6`}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className={`text-xs ${colors.textMuted}`}>المدرس</p>
                  <p className={`text-sm font-medium ${colors.text}`}>{selectedAssignmentData.teacher}</p>
                </div>
                <div>
                  <p className={`text-xs ${colors.textMuted}`}>الدرجة</p>
                  <p className={`text-sm font-medium ${colors.text}`}>{selectedAssignmentData.grade}%</p>
                </div>
              </div>
            </div>

            {selectedAssignmentData.feedback && (
              <div className={`p-4 rounded-xl mb-6 bg-purple-500/10 border border-purple-500/20`}>
                <p className={`text-sm ${colors.text}`}>💡 {selectedAssignmentData.feedback}</p>
              </div>
            )}

            <button
              onClick={() => setShowDetails(false)}
              className="w-full py-3 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700 transition"
            >
              إغلاق
            </button>
          </motion.div>
        </div>
      )}

      <Footer isDark={isDark} />
    </div>
  );
}

export default StudentAssignments;
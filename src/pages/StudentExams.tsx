import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FileText, CheckCircle, XCircle, Clock, 
  ChevronLeft, ChevronRight, Eye, Download,
  Award, AlertCircle, Calendar, BarChart,
  Check, X, HelpCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function StudentExams() {
  const [isDark, setIsDark] = useState(true);
  const [selectedExam, setSelectedExam] = useState<number | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  // بيانات الامتحانات
  const exams = [
    {
      id: 1,
      title: "امتحان الفيزياء - الفصل الأول",
      course: "المراجعة النهائية في الفيزياء",
      date: "15/06/2025",
      duration: "60 دقيقة",
      questions: 25,
      score: 22,
      total: 25,
      status: "completed",
      grade: "A",
      percentage: 88,
      answerSheet: [
        { q: 1, correct: true, studentAnswer: "A", correctAnswer: "A" },
        { q: 2, correct: true, studentAnswer: "B", correctAnswer: "B" },
        { q: 3, correct: false, studentAnswer: "C", correctAnswer: "A" },
        { q: 4, correct: true, studentAnswer: "D", correctAnswer: "D" },
        { q: 5, correct: true, studentAnswer: "B", correctAnswer: "B" },
      ],
      feedback: "أداء ممتاز! ركز على المسائل المقالية في المرة القادمة."
    },
    {
      id: 2,
      title: "امتحان اللغة الفرنسية - المستوى المتقدم",
      course: "اللغة الفرنسية - المستوى المتقدم",
      date: "12/06/2025",
      duration: "45 دقيقة",
      questions: 20,
      score: 16,
      total: 20,
      status: "completed",
      grade: "B+",
      percentage: 80,
      answerSheet: [
        { q: 1, correct: true, studentAnswer: "A", correctAnswer: "A" },
        { q: 2, correct: false, studentAnswer: "C", correctAnswer: "B" },
        { q: 3, correct: true, studentAnswer: "B", correctAnswer: "B" },
        { q: 4, correct: true, studentAnswer: "D", correctAnswer: "D" },
        { q: 5, correct: true, studentAnswer: "A", correctAnswer: "A" },
      ],
      feedback: "أداء جيد، حاول مراجعة قواعد الزمن الماضي."
    },
    {
      id: 3,
      title: "امتحان الإنجليزية - الوحدة الأولى",
      course: "الإنجليزية - استكشاف المجرات",
      date: "10/06/2025",
      duration: "30 دقيقة",
      questions: 15,
      score: 10,
      total: 15,
      status: "pending",
      grade: "-",
      percentage: 0,
      answerSheet: [],
      feedback: "الامتحان في انتظار التصحيح."
    },
    {
      id: 4,
      title: "امتحان العربية - النحو",
      course: "العربية - لغات الكون",
      date: "14/06/2025",
      duration: "45 دقيقة",
      questions: 20,
      score: 18,
      total: 20,
      status: "completed",
      grade: "A-",
      percentage: 90,
      answerSheet: [
        { q: 1, correct: true, studentAnswer: "A", correctAnswer: "A" },
        { q: 2, correct: true, studentAnswer: "B", correctAnswer: "B" },
        { q: 3, correct: true, studentAnswer: "C", correctAnswer: "C" },
        { q: 4, correct: false, studentAnswer: "D", correctAnswer: "B" },
        { q: 5, correct: true, studentAnswer: "A", correctAnswer: "A" },
      ],
      feedback: "ممتاز! أنت متمكن من قواعد النحو."
    },
  ];

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'completed':
        return { label: '✅ مكتمل', className: 'bg-green-500/20 text-green-400' };
      case 'pending':
        return { label: '⏳ قيد التصحيح', className: 'bg-yellow-500/20 text-yellow-400' };
      default:
        return { label: '📝 جديد', className: 'bg-blue-500/20 text-blue-400' };
    }
  };

  const selectedExamData = exams.find(e => e.id === selectedExam);

  const lightModeColors = {
    bg: "bg-gray-800",
    text: "text-gray-100",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-400/30",
    glass: "bg-white/30 backdrop-blur-xl",
    cardBg: "bg-white/95",
    progressBg: "bg-gray-300",
  };

  const darkModeColors = {
    bg: "bg-black",
    text: "text-white",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-500/30",
    glass: "bg-purple-500/10 backdrop-blur-xl",
    cardBg: "bg-slate-950/95",
    progressBg: "bg-gray-700",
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
          {/* العنوان */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="text-right">
              <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>📝 الامتحانات</h1>
              <p className={`text-sm ${colors.textMuted}`}>جميع الامتحانات التي قمت بها</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-sm ${colors.textMuted}`}>
                {exams.filter(e => e.status === 'completed').length} مكتمل
              </span>
              <span className={`text-sm ${colors.textMuted}`}>
                {exams.filter(e => e.status === 'pending').length} قيد التصحيح
              </span>
            </div>
          </div>

          {/* إحصائيات سريعة */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
            {[
              { label: "إجمالي الامتحانات", value: exams.length, icon: FileText },
              { label: "مكتملة", value: exams.filter(e => e.status === 'completed').length, icon: CheckCircle },
              { label: "متوسط الدرجات", value: `${Math.round(exams.filter(e => e.status === 'completed').reduce((acc, e) => acc + e.percentage, 0) / exams.filter(e => e.status === 'completed').length || 0)}%`, icon: Award },
              { label: "أعلى درجة", value: `${Math.max(...exams.filter(e => e.status === 'completed').map(e => e.percentage), 0)}%`, icon: BarChart },
            ].map((stat, index) => (
              <div key={index} className={`p-4 rounded-xl text-center ${colors.glass} border ${colors.border}`}>
                <stat.icon className="w-5 h-5 text-purple-400 mx-auto mb-1" />
                <p className={`text-xl font-bold ${colors.text}`}>{stat.value}</p>
                <p className={`text-xs ${colors.textMuted}`}>{stat.label}</p>
              </div>
            ))}
          </div>

          {/* قائمة الامتحانات */}
          <div className="space-y-4">
            {exams.map((exam) => (
              <motion.div
                key={exam.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-5 rounded-xl border ${colors.border} ${colors.glass} transition-all hover:border-purple-500`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className={`text-base sm:text-lg font-bold ${colors.text}`}>{exam.title}</h3>
                      <span className={`text-xs px-3 py-1 rounded-full ${getStatusBadge(exam.status).className}`}>
                        {getStatusBadge(exam.status).label}
                      </span>
                    </div>
                    <p className={`text-sm ${colors.textMuted}`}>{exam.course}</p>
                    <div className="flex flex-wrap gap-4 mt-2 text-xs">
                      <span className={colors.textMuted}>📅 {exam.date}</span>
                      <span className={colors.textMuted}>⏱️ {exam.duration}</span>
                      <span className={colors.textMuted}>❓ {exam.questions} سؤال</span>
                      {exam.status === 'completed' && (
                        <span className={colors.text}>
                          📊 {exam.score}/{exam.total} ({exam.percentage}%)
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {exam.status === 'completed' && (
                      <button
                        onClick={() => {
                          setSelectedExam(exam.id);
                          setShowDetails(true);
                        }}
                        className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${isDark ? "bg-purple-600 hover:bg-purple-700" : "bg-purple-500 hover:bg-purple-600"} text-white`}
                      >
                        <Eye className="w-4 h-4 inline ml-1" />
                        عرض التفاصيل
                      </button>
                    )}
                    <button className={`px-4 py-2 rounded-xl border ${colors.border} ${colors.text} text-sm font-semibold hover:bg-purple-500/10 transition`}>
                      {exam.status === 'pending' ? '⏳ انتظار' : '📥 تحميل'}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* نافذة تفاصيل الامتحان */}
      {showDetails && selectedExamData && (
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
              <h2 className={`text-2xl font-bold ${colors.text}`}>{selectedExamData.title}</h2>
              <p className={`text-sm ${colors.textMuted}`}>{selectedExamData.course}</p>
            </div>

            {/* ملخص النتيجة */}
            <div className={`p-4 rounded-xl mb-6 ${selectedExamData.percentage >= 80 ? 'bg-green-500/10 border border-green-500/30' : selectedExamData.percentage >= 60 ? 'bg-yellow-500/10 border border-yellow-500/30' : 'bg-red-500/10 border border-red-500/30'}`}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className={`text-sm ${colors.textMuted}`}>النتيجة</p>
                  <p className={`text-2xl font-bold ${colors.text}`}>{selectedExamData.score}/{selectedExamData.total}</p>
                </div>
                <div>
                  <p className={`text-sm ${colors.textMuted}`}>النسبة</p>
                  <p className={`text-2xl font-bold ${selectedExamData.percentage >= 80 ? 'text-green-400' : selectedExamData.percentage >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                    {selectedExamData.percentage}%
                  </p>
                </div>
                <div>
                  <p className={`text-sm ${colors.textMuted}`}>التقدير</p>
                  <p className={`text-2xl font-bold text-purple-400`}>{selectedExamData.grade}</p>
                </div>
              </div>
            </div>

            {/* التغذية الراجعة */}
            {selectedExamData.feedback && (
              <div className={`p-4 rounded-xl mb-6 ${isDark ? "bg-purple-500/10 border border-purple-500/20" : "bg-purple-100/50 border border-purple-200"}`}>
                <p className={`text-sm ${colors.text}`}>💡 {selectedExamData.feedback}</p>
              </div>
            )}

            {/* ورقة الإجابات */}
            <div className="mb-6">
              <h3 className={`text-lg font-bold mb-3 ${colors.text}`}>📋 ورقة الإجابات</h3>
              <div className="space-y-2">
                {selectedExamData.answerSheet.map((item) => (
                  <div key={item.q} className={`flex items-center justify-between p-3 rounded-xl ${item.correct ? 'bg-green-500/10 border border-green-500/30' : 'bg-red-500/10 border border-red-500/30'}`}>
                    <div className="flex items-center gap-3">
                      <span className={`text-sm font-medium ${colors.text}`}>السؤال {item.q}</span>
                      {item.correct ? (
                        <Check className="w-5 h-5 text-green-400" />
                      ) : (
                        <X className="w-5 h-5 text-red-400" />
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className={colors.textMuted}>إجابتك: <span className={colors.text}>{item.studentAnswer}</span></span>
                      {!item.correct && (
                        <span className="text-green-400">الصحيح: {item.correctAnswer}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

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

export default StudentExams;
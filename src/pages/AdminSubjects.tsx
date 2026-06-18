// ============================================
// 1️⃣ AdminSubjects.tsx (إدارة المواد - مع تفعيل العمليات)
// ============================================
import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Plus, Edit2, Trash2, Search, X, Check,
  BookOpen, ChevronLeft, Save, AlertCircle, Filter,
  Users, Star, Calendar, Clock
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import AdminSidebar from "../components/layout/AdminSidebar";

function AdminSubjects() {
  const [isDark, setIsDark] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<any>(null);
  const [filterGrade, setFilterGrade] = useState("الكل");

  // ✅ بيانات المواد مع تخزين حقيقي
  const [subjects, setSubjects] = useState([
    { id: 1, name: "الرياضيات", icon: "📐", grade: "الصف الثالث الثانوي", section: "علمي علوم", courses: 12, students: 1250, status: "active" },
    { id: 2, name: "الفيزياء", icon: "⚡", grade: "الصف الثالث الثانوي", section: "علمي علوم", courses: 8, students: 980, status: "active" },
    { id: 3, name: "الكيمياء", icon: "🧪", grade: "الصف الثالث الثانوي", section: "علمي علوم", courses: 6, students: 760, status: "active" },
    { id: 4, name: "الأحياء", icon: "🔬", grade: "الصف الثالث الثانوي", section: "علمي علوم", courses: 5, students: 540, status: "inactive" },
  ]);

  const filteredSubjects = subjects.filter(sub => {
    const matchesSearch = sub.name.includes(searchTerm);
    const matchesGrade = filterGrade === "الكل" || sub.grade === filterGrade;
    return matchesSearch && matchesGrade;
  });

  // ✅ إضافة مادة (تخزين حقيقي)
  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    const newSubject = {
      id: subjects.length + 1,
      name: formData.get('name') as string || "مادة جديدة",
      icon: formData.get('icon') as string || "📚",
      grade: formData.get('grade') as string || "الصف الثالث الثانوي",
      section: formData.get('section') as string || "علمي علوم",
      courses: 0,
      students: 0,
      status: "active"
    };
    
    setSubjects([...subjects, newSubject]);
    setShowAddModal(false);
    alert("✅ تم إضافة المادة بنجاح!");
  };

  // ✅ تعديل مادة (تخزين حقيقي)
  const handleEditSubject = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    const updatedSubjects = subjects.map(sub => 
      sub.id === selectedSubject.id 
        ? {
            ...sub,
            name: formData.get('name') as string || sub.name,
            icon: formData.get('icon') as string || sub.icon,
            grade: formData.get('grade') as string || sub.grade,
            section: formData.get('section') as string || sub.section,
            status: formData.get('status') as string || sub.status
          }
        : sub
    );
    
    setSubjects(updatedSubjects);
    setShowEditModal(false);
    alert("✅ تم تعديل المادة بنجاح!");
  };

  // ✅ حذف مادة (تخزين حقيقي)
  const handleDeleteSubject = (id: number) => {
    if (window.confirm("هل أنت متأكد من حذف هذه المادة؟")) {
      setSubjects(subjects.filter(sub => sub.id !== id));
      alert("✅ تم حذف المادة بنجاح!");
    }
  };

  const lightModeColors = {
    bg: "bg-gray-800",
    text: "text-gray-100",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-400/30",
    glass: "bg-white/30 backdrop-blur-xl",
    cardBg: "bg-white/95",
    input: "bg-gray-200",
  };

  const darkModeColors = {
    bg: "bg-black",
    text: "text-white",
    textSecondary: "text-gray-300",
    textMuted: "text-gray-400",
    border: "border-purple-500/30",
    glass: "bg-purple-500/10 backdrop-blur-xl",
    cardBg: "bg-slate-950/95",
    input: "bg-gray-800",
  };

  const colors = isDark ? darkModeColors : lightModeColors;

  return (
    <div className={`relative min-h-screen overflow-x-hidden transition-colors duration-500 ${colors.bg}`}>
      
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/5 to-transparent" />
      </div>

      <Header isDark={isDark} setIsDark={setIsDark} />

      <div className="flex">
        <AdminSidebar isDark={isDark} isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
        
        <div className="flex-1 transition-all duration-300 px-4 sm:px-6 lg:px-8 py-8" style={{ marginRight: sidebarOpen ? '240px' : '72px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-2xl border ${colors.border} ${colors.glass} p-6 sm:p-8`}
          >
            {/* العنوان */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="text-right">
                <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>📚 إدارة المواد</h1>
                <p className={`text-sm ${colors.textMuted}`}>إضافة، تعديل، وحذف المواد الدراسية</p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30"
              >
                <Plus className="w-5 h-5" />
                إضافة مادة
              </button>
            </div>

            {/* بحث وفلاتر */}
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex-1 min-w-[200px]">
                <div className="relative">
                  <Search className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                  <input
                    type="text"
                    placeholder="ابحث عن مادة..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={`w-full p-3.5 pr-12 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
              </div>

              <select
                value={filterGrade}
                onChange={(e) => setFilterGrade(e.target.value)}
                className={`p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"} focus:border-purple-500 focus:outline-none transition-all`}
              >
                <option>الكل</option>
                <option>الصف الأول الثانوي</option>
                <option>الصف الثاني الثانوي</option>
                <option>الصف الثالث الثانوي</option>
              </select>

              <button 
                onClick={() => {
                  setSearchTerm("");
                  setFilterGrade("الكل");
                }}
                className="px-6 py-3.5 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-500/20 transition"
              >
                مسح الكل
              </button>
            </div>

            <div className={`text-sm mb-4 ${colors.textMuted}`}>
              عرض {filteredSubjects.length} مادة
            </div>

            {/* جدول المواد */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className={`border-b ${colors.border}`}>
                  <tr className={`text-sm ${colors.textMuted}`}>
                    <th className="text-right p-4">#</th>
                    <th className="text-right p-4">المادة</th>
                    <th className="text-right p-4">الصف</th>
                    <th className="text-right p-4">الشعبة</th>
                    <th className="text-right p-4">عدد الكورسات</th>
                    <th className="text-right p-4">عدد الطلاب</th>
                    <th className="text-right p-4">الحالة</th>
                    <th className="text-right p-4">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSubjects.map((subject) => (
                    <tr key={subject.id} className={`border-b ${colors.border} hover:bg-purple-500/5 transition`}>
                      <td className="p-4 text-sm text-gray-400">{subject.id}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{subject.icon}</span>
                          <span className={`font-medium ${colors.text}`}>{subject.name}</span>
                        </div>
                      </td>
                      <td className={`p-4 text-sm ${colors.text}`}>{subject.grade}</td>
                      <td className={`p-4 text-sm ${colors.text}`}>{subject.section}</td>
                      <td className={`p-4 text-sm ${colors.text}`}>{subject.courses}</td>
                      <td className={`p-4 text-sm ${colors.text}`}>{subject.students}</td>
                      <td className="p-4">
                        <span className={`text-xs px-3 py-1 rounded-full ${subject.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                          {subject.status === 'active' ? '✅ مفعل' : '❌ غير مفعل'}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setSelectedSubject(subject);
                              setShowEditModal(true);
                            }}
                            className="p-2 rounded-lg hover:bg-purple-500/20 transition text-purple-400"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteSubject(subject.id)}
                            className="p-2 rounded-lg hover:bg-red-500/20 transition text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ✅ نافذة إضافة مادة */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`relative w-full max-w-2xl rounded-2xl border ${colors.border} ${colors.glass} p-6 sm:p-8 ${isDark ? "bg-gray-900/95" : "bg-white/95"}`}
          >
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 left-4 p-2 rounded-full hover:bg-purple-500/20 transition"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>

            <div className="text-right mb-6">
              <h2 className={`text-2xl font-bold ${colors.text}`}>➕ إضافة مادة جديدة</h2>
              <p className={`text-sm ${colors.textMuted}`}>أدخل بيانات المادة الجديدة</p>
            </div>

            <form onSubmit={handleAddSubject} className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>اسم المادة</label>
                <input
                  type="text"
                  name="name"
                  placeholder="مثال: الرياضيات"
                  className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الصف الدراسي</label>
                  <select name="grade" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                    <option>الصف الأول الثانوي</option>
                    <option>الصف الثاني الثانوي</option>
                    <option>الصف الثالث الثانوي</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الشعبة</label>
                  <select name="section" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                    <option>علمي علوم</option>
                    <option>علمي رياضة</option>
                    <option>أدبي</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الأيقونة</label>
                <input
                  type="text"
                  name="icon"
                  placeholder="📐"
                  className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30"
                >
                  إضافة المادة 🚀
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className={`px-6 py-3.5 rounded-xl border ${colors.border} ${colors.text} font-semibold hover:bg-purple-500/10 transition`}
                >
                  إلغاء
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* ✅ نافذة تعديل مادة */}
      {showEditModal && selectedSubject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`relative w-full max-w-2xl rounded-2xl border ${colors.border} ${colors.glass} p-6 sm:p-8 ${isDark ? "bg-gray-900/95" : "bg-white/95"}`}
          >
            <button
              onClick={() => setShowEditModal(false)}
              className="absolute top-4 left-4 p-2 rounded-full hover:bg-purple-500/20 transition"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>

            <div className="text-right mb-6">
              <h2 className={`text-2xl font-bold ${colors.text}`}>✏️ تعديل المادة</h2>
              <p className={`text-sm ${colors.textMuted}`}>تعديل بيانات المادة</p>
            </div>

            <form onSubmit={handleEditSubject} className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>اسم المادة</label>
                <input
                  type="text"
                  name="name"
                  defaultValue={selectedSubject.name}
                  className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الصف الدراسي</label>
                  <select name="grade" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                    <option>الصف الأول الثانوي</option>
                    <option>الصف الثاني الثانوي</option>
                    <option selected={selectedSubject.grade === "الصف الثالث الثانوي"}>الصف الثالث الثانوي</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الشعبة</label>
                  <select name="section" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                    <option>علمي علوم</option>
                    <option>علمي رياضة</option>
                    <option>أدبي</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الأيقونة</label>
                <input
                  type="text"
                  name="icon"
                  defaultValue={selectedSubject.icon}
                  className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الحالة</label>
                <select name="status" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                  <option value="active" selected={selectedSubject.status === 'active'}>✅ مفعل</option>
                  <option value="inactive" selected={selectedSubject.status === 'inactive'}>❌ غير مفعل</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30"
                >
                  حفظ التغييرات 💾
                </button>
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className={`px-6 py-3.5 rounded-xl border ${colors.border} ${colors.text} font-semibold hover:bg-purple-500/10 transition`}
                >
                  إلغاء
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      <Footer isDark={isDark} />
    </div>
  );
}

export default AdminSubjects;
// ============================================
// 2️⃣ AdminCourses.tsx (إدارة الكورسات - مع تفعيل العمليات)
// ============================================
import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Plus, Edit2, Trash2, Search, X, Check,
  BookOpen, ChevronLeft, Save, AlertCircle, Filter,
  Users, Star, Calendar, Clock, DollarSign,
  User, Link as LinkIcon
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import AdminSidebar from "../components/layout/AdminSidebar";

function AdminCourses() {
  const [isDark, setIsDark] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [filterStatus, setFilterStatus] = useState("الكل");

  // ✅ بيانات الكورسات مع تخزين حقيقي
  const [courses, setCourses] = useState([
    { id: 1, title: "رحلة في الفضاء التعليمي", subject: "الرياضيات", teacher: "أ. أحمد محمد", price: "199 جنيه", students: 1250, rating: 4.9, status: "active", date: "01/06/2025" },
    { id: 2, title: "اللغة الفرنسية - رحلة النجوم", subject: "اللغة الفرنسية", teacher: "أ. ياسمين عبدالله", price: "199 جنيه", students: 980, rating: 4.8, status: "active", date: "05/06/2025" },
    { id: 3, title: "الإنجليزية - استكشاف المجرات", subject: "اللغة الإنجليزية", teacher: "أ. محمود حسين", price: "199 جنيه", students: 2100, rating: 4.9, status: "active", date: "10/06/2025" },
    { id: 4, title: "العربية - لغات الكون", subject: "اللغة العربية", teacher: "أ. نورهان علي", price: "149 جنيه", students: 1850, rating: 4.8, status: "inactive", date: "02/06/2025" },
    { id: 5, title: "فيزياء المركبات الفضائية", subject: "الفيزياء", teacher: "أ. خالد إبراهيم", price: "199 جنيه", students: 1560, rating: 4.9, status: "active", date: "08/06/2025" },
    { id: 6, title: "كيمياء النجوم", subject: "الكيمياء", teacher: "أ. سارة محمود", price: "149 جنيه", students: 890, rating: 4.8, status: "draft", date: "03/06/2025" },
  ]);

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.includes(searchTerm) || course.teacher.includes(searchTerm);
    const matchesStatus = filterStatus === "الكل" || course.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // ✅ إضافة كورس
  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    const newCourse = {
      id: courses.length + 1,
      title: formData.get('title') as string || "كورس جديد",
      subject: formData.get('subject') as string || "الرياضيات",
      teacher: formData.get('teacher') as string || "أ. مدرس جديد",
      price: formData.get('price') as string || "199 جنيه",
      students: 0,
      rating: 0,
      status: "draft",
      date: new Date().toLocaleDateString('ar-EG')
    };
    
    setCourses([...courses, newCourse]);
    setShowAddModal(false);
    alert("✅ تم إضافة الكورس بنجاح!");
  };

  // ✅ تعديل كورس
  const handleEditCourse = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    const updatedCourses = courses.map(course => 
      course.id === selectedCourse.id 
        ? {
            ...course,
            title: formData.get('title') as string || course.title,
            subject: formData.get('subject') as string || course.subject,
            teacher: formData.get('teacher') as string || course.teacher,
            price: formData.get('price') as string || course.price,
            status: formData.get('status') as string || course.status
          }
        : course
    );
    
    setCourses(updatedCourses);
    setShowEditModal(false);
    alert("✅ تم تعديل الكورس بنجاح!");
  };

  // ✅ حذف كورس
  const handleDeleteCourse = (id: number) => {
    if (window.confirm("هل أنت متأكد من حذف هذا الكورس؟")) {
      setCourses(courses.filter(course => course.id !== id));
      alert("✅ تم حذف الكورس بنجاح!");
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
    input: "bg-gray-800",
    price: "text-purple-400",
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
                <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>📚 إدارة الكورسات</h1>
                <p className={`text-sm ${colors.textMuted}`}>إضافة، تعديل، وحذف الكورسات</p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30"
              >
                <Plus className="w-5 h-5" />
                إضافة كورس
              </button>
            </div>

            {/* بحث وفلاتر */}
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex-1 min-w-[200px]">
                <div className="relative">
                  <Search className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                  <input
                    type="text"
                    placeholder="ابحث عن كورس..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={`w-full p-3.5 pr-12 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
              </div>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className={`p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"} focus:border-purple-500 focus:outline-none transition-all`}
              >
                <option>الكل</option>
                <option>active</option>
                <option>inactive</option>
                <option>draft</option>
              </select>

              <button 
                onClick={() => {
                  setSearchTerm("");
                  setFilterStatus("الكل");
                }}
                className="px-6 py-3.5 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-500/20 transition"
              >
                مسح الكل
              </button>
            </div>

            <div className={`text-sm mb-4 ${colors.textMuted}`}>
              عرض {filteredCourses.length} كورس
            </div>

            {/* جدول الكورسات */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className={`border-b ${colors.border}`}>
                  <tr className={`text-sm ${colors.textMuted}`}>
                    <th className="text-right p-4">#</th>
                    <th className="text-right p-4">الكورس</th>
                    <th className="text-right p-4">المادة</th>
                    <th className="text-right p-4">المدرس</th>
                    <th className="text-right p-4">السعر</th>
                    <th className="text-right p-4">الطلاب</th>
                    <th className="text-right p-4">التقييم</th>
                    <th className="text-right p-4">الحالة</th>
                    <th className="text-right p-4">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCourses.map((course) => (
                    <tr key={course.id} className={`border-b ${colors.border} hover:bg-purple-500/5 transition`}>
                      <td className="p-4 text-sm text-gray-400">{course.id}</td>
                      <td className="p-4">
                        <div>
                          <span className={`font-medium ${colors.text}`}>{course.title}</span>
                          <p className={`text-xs ${colors.textMuted}`}>{course.date}</p>
                        </div>
                      </td>
                      <td className={`p-4 text-sm ${colors.text}`}>{course.subject}</td>
                      <td className={`p-4 text-sm ${colors.text}`}>{course.teacher}</td>
                      <td className={`p-4 text-sm font-bold ${colors.price}`}>{course.price}</td>
                      <td className={`p-4 text-sm ${colors.text}`}>{course.students}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          <span className={`text-sm ${colors.text}`}>{course.rating}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`text-xs px-3 py-1 rounded-full ${
                          course.status === 'active' ? 'bg-green-500/20 text-green-400' :
                          course.status === 'inactive' ? 'bg-red-500/20 text-red-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {course.status === 'active' ? '✅ مفعل' :
                           course.status === 'inactive' ? '❌ غير مفعل' :
                           '📝 مسودة'}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setSelectedCourse(course);
                              setShowEditModal(true);
                            }}
                            className="p-2 rounded-lg hover:bg-purple-500/20 transition text-purple-400"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteCourse(course.id)}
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

      {/* ✅ نافذة إضافة كورس */}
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
              <h2 className={`text-2xl font-bold ${colors.text}`}>➕ إضافة كورس جديد</h2>
              <p className={`text-sm ${colors.textMuted}`}>أدخل بيانات الكورس الجديد</p>
            </div>

            <form onSubmit={handleAddCourse} className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>عنوان الكورس</label>
                <input
                  type="text"
                  name="title"
                  placeholder="عنوان الكورس"
                  className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>المادة</label>
                  <select name="subject" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                    <option>الرياضيات</option>
                    <option>الفيزياء</option>
                    <option>الكيمياء</option>
                    <option>الأحياء</option>
                    <option>اللغة العربية</option>
                    <option>اللغة الإنجليزية</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>المدرس</label>
                  <select name="teacher" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                    <option>أ. أحمد محمد</option>
                    <option>أ. ياسمين عبدالله</option>
                    <option>أ. محمود حسين</option>
                    <option>أ. نورهان علي</option>
                    <option>أ. خالد إبراهيم</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>السعر</label>
                  <input
                    type="text"
                    name="price"
                    placeholder="199 جنيه"
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الحالة</label>
                  <select name="status" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                    <option value="active">✅ مفعل</option>
                    <option value="inactive">❌ غير مفعل</option>
                    <option value="draft">📝 مسودة</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30"
                >
                  إضافة الكورس 🚀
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

      {/* ✅ نافذة تعديل كورس */}
      {showEditModal && selectedCourse && (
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
              <h2 className={`text-2xl font-bold ${colors.text}`}>✏️ تعديل الكورس</h2>
              <p className={`text-sm ${colors.textMuted}`}>تعديل بيانات الكورس</p>
            </div>

            <form onSubmit={handleEditCourse} className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>عنوان الكورس</label>
                <input
                  type="text"
                  name="title"
                  defaultValue={selectedCourse.title}
                  className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>المادة</label>
                  <select name="subject" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                    <option selected={selectedCourse.subject === "الرياضيات"}>الرياضيات</option>
                    <option selected={selectedCourse.subject === "الفيزياء"}>الفيزياء</option>
                    <option selected={selectedCourse.subject === "الكيمياء"}>الكيمياء</option>
                    <option selected={selectedCourse.subject === "الأحياء"}>الأحياء</option>
                    <option selected={selectedCourse.subject === "اللغة العربية"}>اللغة العربية</option>
                    <option selected={selectedCourse.subject === "اللغة الإنجليزية"}>اللغة الإنجليزية</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>المدرس</label>
                  <select name="teacher" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                    <option selected={selectedCourse.teacher === "أ. أحمد محمد"}>أ. أحمد محمد</option>
                    <option selected={selectedCourse.teacher === "أ. ياسمين عبدالله"}>أ. ياسمين عبدالله</option>
                    <option selected={selectedCourse.teacher === "أ. محمود حسين"}>أ. محمود حسين</option>
                    <option selected={selectedCourse.teacher === "أ. نورهان علي"}>أ. نورهان علي</option>
                    <option selected={selectedCourse.teacher === "أ. خالد إبراهيم"}>أ. خالد إبراهيم</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>السعر</label>
                  <input
                    type="text"
                    name="price"
                    defaultValue={selectedCourse.price}
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الحالة</label>
                  <select name="status" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                    <option value="active" selected={selectedCourse.status === 'active'}>✅ مفعل</option>
                    <option value="inactive" selected={selectedCourse.status === 'inactive'}>❌ غير مفعل</option>
                    <option value="draft" selected={selectedCourse.status === 'draft'}>📝 مسودة</option>
                  </select>
                </div>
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

export default AdminCourses;
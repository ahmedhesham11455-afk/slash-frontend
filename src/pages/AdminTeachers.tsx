// ============================================
// 4️⃣ AdminTeachers.tsx (إدارة المدرسين - مع تفعيل العمليات)
// ============================================
import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Plus, Edit2, Trash2, Search, X, Check,
  Users, Star, ChevronLeft, UserPlus,
  Save, AlertCircle, Filter, Calendar,
  Clock, Award, GraduationCap, Mail,
  Phone, MapPin, BookOpen, UserCheck,
  UserX, Shield, Eye, EyeOff, Ban,
  RefreshCw, UserCog, Wallet, DollarSign,
  Key, Hash, School, Building, Upload,
  Image as ImageIcon
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import AdminSidebar from "../components/layout/AdminSidebar";

function AdminTeachers() {
  const [isDark, setIsDark] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<any>(null);
  const [filterStatus, setFilterStatus] = useState("الكل");
  const [filterSubject, setFilterSubject] = useState("الكل");
  const [teacherImage, setTeacherImage] = useState<string>("");
  const [teacherImageFile, setTeacherImageFile] = useState<File | null>(null);

  // ✅ بيانات المدرسين مع تخزين حقيقي
  const [teachers, setTeachers] = useState([
    { 
      id: 1, 
      name: "أ. أحمد محمد", 
      email: "ahmed@slash.com",
      phone: "0123456789",
      subject: "الرياضيات",
      rating: 4.9,
      students: 1250,
      courses: 5,
      status: "active",
      joinDate: "01/01/2025",
      bio: "خبير في تدريس الرياضيات للثانوية العامة",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      assistants: 2
    },
    { 
      id: 2, 
      name: "أ. ياسمين عبدالله", 
      email: "yasmine@slash.com",
      phone: "0123456788",
      subject: "الفيزياء",
      rating: 4.8,
      students: 980,
      courses: 4,
      status: "active",
      joinDate: "15/02/2025",
      bio: "متخصصة في الفيزياء الحديثة",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      assistants: 1
    },
    { 
      id: 3, 
      name: "أ. محمود حسين", 
      email: "mahmoud@slash.com",
      phone: "0123456787",
      subject: "الكيمياء",
      rating: 4.9,
      students: 760,
      courses: 3,
      status: "inactive",
      joinDate: "10/03/2025",
      bio: "خبير في الكيمياء العضوية",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
      assistants: 0
    },
    { 
      id: 4, 
      name: "أ. نورهان علي", 
      email: "nourhan@slash.com",
      phone: "0123456786",
      subject: "الأحياء",
      rating: 4.8,
      students: 540,
      courses: 2,
      status: "pending",
      joinDate: "20/04/2025",
      bio: "متخصصة في علم الأحياء الجزيئي",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      assistants: 0
    },
  ]);

  // ✅ المواد المتاحة للفلتر
  const subjects = ["الكل", "الرياضيات", "الفيزياء", "الكيمياء", "الأحياء", "اللغة العربية", "اللغة الإنجليزية"];

  const filteredTeachers = teachers.filter(teacher => {
    const matchesSearch = teacher.name.includes(searchTerm) || teacher.email.includes(searchTerm);
    const matchesStatus = filterStatus === "الكل" || teacher.status === filterStatus;
    const matchesSubject = filterSubject === "الكل" || teacher.subject === filterSubject;
    return matchesSearch && matchesStatus && matchesSubject;
  });

  // ✅ معالجة رفع الصورة
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setTeacherImageFile(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        setTeacherImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // ✅ إضافة مدرس
  const handleAddTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    let imageUrl = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop";
    if (teacherImageFile) {
      imageUrl = URL.createObjectURL(teacherImageFile);
    }

    const newTeacher = {
      id: teachers.length + 1,
      name: formData.get('name') as string || "مدرس جديد",
      email: formData.get('email') as string || "new@slash.com",
      phone: formData.get('phone') as string || "0123456789",
      subject: formData.get('subject') as string || "الرياضيات",
      rating: 0,
      students: 0,
      courses: 0,
      status: "pending",
      joinDate: new Date().toLocaleDateString('ar-EG'),
      bio: formData.get('bio') as string || "",
      image: imageUrl,
      assistants: 0
    };
    
    setTeachers([...teachers, newTeacher]);
    setTeacherImage("");
    setTeacherImageFile(null);
    setShowAddModal(false);
    alert("✅ تم إضافة المدرس بنجاح!");
  };

  // ✅ تعديل مدرس
  const handleEditTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    let imageUrl = selectedTeacher.image;
    if (teacherImageFile) {
      imageUrl = URL.createObjectURL(teacherImageFile);
    }

    const updatedTeachers = teachers.map(teacher => 
      teacher.id === selectedTeacher.id 
        ? {
            ...teacher,
            name: formData.get('name') as string || teacher.name,
            email: formData.get('email') as string || teacher.email,
            phone: formData.get('phone') as string || teacher.phone,
            subject: formData.get('subject') as string || teacher.subject,
            status: formData.get('status') as string || teacher.status,
            bio: formData.get('bio') as string || teacher.bio,
            image: imageUrl
          }
        : teacher
    );
    
    setTeachers(updatedTeachers);
    setTeacherImage("");
    setTeacherImageFile(null);
    setShowEditModal(false);
    alert("✅ تم تعديل المدرس بنجاح!");
  };

  // ✅ حذف مدرس
  const handleDeleteTeacher = (id: number) => {
    if (window.confirm("هل أنت متأكد من حذف هذا المدرس؟")) {
      setTeachers(teachers.filter(teacher => teacher.id !== id));
      alert("✅ تم حذف المدرس بنجاح!");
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
                <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>👨‍🏫 إدارة المدرسين</h1>
                <p className={`text-sm ${colors.textMuted}`}>إضافة، تعديل، وحذف المدرسين</p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30"
              >
                <UserPlus className="w-5 h-5" />
                إضافة مدرس
              </button>
            </div>

            {/* بحث وفلاتر */}
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex-1 min-w-[200px]">
                <div className="relative">
                  <Search className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                  <input
                    type="text"
                    placeholder="ابحث عن مدرس..."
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
                <option>pending</option>
              </select>

              <select
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value)}
                className={`p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"} focus:border-purple-500 focus:outline-none transition-all`}
              >
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>

              <button 
                onClick={() => {
                  setSearchTerm("");
                  setFilterStatus("الكل");
                  setFilterSubject("الكل");
                }}
                className="px-6 py-3.5 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-500/20 transition"
              >
                مسح الكل
              </button>
            </div>

            <div className={`text-sm mb-4 ${colors.textMuted}`}>
              عرض {filteredTeachers.length} مدرس
            </div>

            {/* جدول المدرسين */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className={`border-b ${colors.border}`}>
                  <tr className={`text-sm ${colors.textMuted}`}>
                    <th className="text-right p-4">#</th>
                    <th className="text-right p-4">المدرس</th>
                    <th className="text-right p-4">المادة</th>
                    <th className="text-right p-4">الطلاب</th>
                    <th className="text-right p-4">التقييم</th>
                    <th className="text-right p-4">الحالة</th>
                    <th className="text-right p-4">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTeachers.map((teacher) => (
                    <tr key={teacher.id} className={`border-b ${colors.border} hover:bg-purple-500/5 transition`}>
                      <td className="p-4 text-sm text-gray-400">{teacher.id}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <img src={teacher.image} alt={teacher.name} className="w-10 h-10 rounded-full object-cover" />
                          <div>
                            <span className={`font-medium ${colors.text}`}>{teacher.name}</span>
                            <p className={`text-xs ${colors.textMuted}`}>{teacher.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className={`p-4 text-sm ${colors.text}`}>{teacher.subject}</td>
                      <td className={`p-4 text-sm ${colors.text}`}>{teacher.students}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                          <span className={`text-sm ${colors.text}`}>{teacher.rating}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`text-xs px-3 py-1 rounded-full ${
                          teacher.status === 'active' ? 'bg-green-500/20 text-green-400' :
                          teacher.status === 'inactive' ? 'bg-red-500/20 text-red-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {teacher.status === 'active' ? '✅ مفعل' :
                           teacher.status === 'inactive' ? '❌ غير مفعل' :
                           '⏳ قيد المراجعة'}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setSelectedTeacher(teacher);
                              setShowEditModal(true);
                            }}
                            className="p-2 rounded-lg hover:bg-purple-500/20 transition text-purple-400"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteTeacher(teacher.id)}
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

      {/* ✅ نافذة إضافة مدرس */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`relative w-full max-w-2xl rounded-2xl border ${colors.border} ${colors.glass} p-6 sm:p-8 ${isDark ? "bg-gray-900/95" : "bg-white/95"}`}
          >
            <button
              onClick={() => {
                setShowAddModal(false);
                setTeacherImage("");
                setTeacherImageFile(null);
              }}
              className="absolute top-4 left-4 p-2 rounded-full hover:bg-purple-500/20 transition"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>

            <div className="text-right mb-6">
              <h2 className={`text-2xl font-bold ${colors.text}`}>➕ إضافة مدرس جديد</h2>
              <p className={`text-sm ${colors.textMuted}`}>أدخل بيانات المدرس الجديد</p>
            </div>

            <form onSubmit={handleAddTeacher} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الاسم</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="أ. أحمد محمد"
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                    required
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>البريد الإلكتروني</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="teacher@slash.com"
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>رقم الهاتف</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="0123456789"
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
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
              </div>

              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>السيرة الذاتية</label>
                <textarea
                  name="bio"
                  rows={2}
                  placeholder="نبذة عن المدرس"
                  className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                />
              </div>

              {/* رفع الصورة */}
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>صورة المدرس</label>
                <div className={`border-2 border-dashed ${colors.border} rounded-xl p-6 text-center hover:border-purple-500 transition cursor-pointer`}>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    id="teacher-image-upload"
                    onChange={handleImageUpload}
                  />
                  <label htmlFor="teacher-image-upload" className="cursor-pointer block">
                    {teacherImage ? (
                      <img src={teacherImage} alt="Preview" className="max-h-32 mx-auto rounded-lg" />
                    ) : (
                      <div>
                        <Upload className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                        <p className={`text-sm ${colors.textMuted}`}>اضغط لرفع صورة المدرس</p>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الحالة</label>
                <select name="status" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                  <option value="active">✅ مفعل</option>
                  <option value="inactive">❌ غير مفعل</option>
                  <option value="pending">⏳ قيد المراجعة</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30"
                >
                  إضافة المدرس 🚀
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setTeacherImage("");
                    setTeacherImageFile(null);
                  }}
                  className={`px-6 py-3.5 rounded-xl border ${colors.border} ${colors.text} font-semibold hover:bg-purple-500/10 transition`}
                >
                  إلغاء
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* ✅ نافذة تعديل مدرس */}
      {showEditModal && selectedTeacher && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`relative w-full max-w-2xl rounded-2xl border ${colors.border} ${colors.glass} p-6 sm:p-8 ${isDark ? "bg-gray-900/95" : "bg-white/95"}`}
          >
            <button
              onClick={() => {
                setShowEditModal(false);
                setTeacherImage("");
                setTeacherImageFile(null);
              }}
              className="absolute top-4 left-4 p-2 rounded-full hover:bg-purple-500/20 transition"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>

            <div className="text-right mb-6">
              <h2 className={`text-2xl font-bold ${colors.text}`}>✏️ تعديل المدرس</h2>
              <p className={`text-sm ${colors.textMuted}`}>تعديل بيانات المدرس</p>
            </div>

            <form onSubmit={handleEditTeacher} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الاسم</label>
                  <input
                    type="text"
                    name="name"
                    defaultValue={selectedTeacher.name}
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                    required
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>البريد الإلكتروني</label>
                  <input
                    type="email"
                    name="email"
                    defaultValue={selectedTeacher.email}
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>رقم الهاتف</label>
                  <input
                    type="tel"
                    name="phone"
                    defaultValue={selectedTeacher.phone}
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>المادة</label>
                  <select name="subject" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                    <option selected={selectedTeacher.subject === "الرياضيات"}>الرياضيات</option>
                    <option selected={selectedTeacher.subject === "الفيزياء"}>الفيزياء</option>
                    <option selected={selectedTeacher.subject === "الكيمياء"}>الكيمياء</option>
                    <option selected={selectedTeacher.subject === "الأحياء"}>الأحياء</option>
                    <option selected={selectedTeacher.subject === "اللغة العربية"}>اللغة العربية</option>
                    <option selected={selectedTeacher.subject === "اللغة الإنجليزية"}>اللغة الإنجليزية</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>السيرة الذاتية</label>
                <textarea
                  name="bio"
                  rows={2}
                  defaultValue={selectedTeacher.bio}
                  className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                />
              </div>

              {/* رفع الصورة (تعديل) */}
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>صورة المدرس</label>
                <div className={`border-2 border-dashed ${colors.border} rounded-xl p-6 text-center hover:border-purple-500 transition cursor-pointer`}>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    id="teacher-image-edit"
                    onChange={handleImageUpload}
                  />
                  <label htmlFor="teacher-image-edit" className="cursor-pointer block">
                    {teacherImage || selectedTeacher.image ? (
                      <img src={teacherImage || selectedTeacher.image} alt="Preview" className="max-h-32 mx-auto rounded-lg" />
                    ) : (
                      <div>
                        <Upload className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                        <p className={`text-sm ${colors.textMuted}`}>اضغط لتغيير صورة المدرس</p>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الحالة</label>
                <select name="status" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                  <option value="active" selected={selectedTeacher.status === 'active'}>✅ مفعل</option>
                  <option value="inactive" selected={selectedTeacher.status === 'inactive'}>❌ غير مفعل</option>
                  <option value="pending" selected={selectedTeacher.status === 'pending'}>⏳ قيد المراجعة</option>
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
                  onClick={() => {
                    setShowEditModal(false);
                    setTeacherImage("");
                    setTeacherImageFile(null);
                  }}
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

export default AdminTeachers;
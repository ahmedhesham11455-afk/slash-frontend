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
  Image as ImageIcon, Download, FileSpreadsheet,
  User, CreditCard, CalendarDays, RefreshCcw,
  Printer, FileText, UserCircle, HashIcon,
  Users as UsersIcon, FileDown, Copy,
  Filter as FilterIcon, BarChart, PieChart,
  TrendingUp, TrendingDown, Layers
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import AdminSidebar from "../components/layout/AdminSidebar";

function AdminStudents() {
  const [isDark, setIsDark] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [showBanModal, setShowBanModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [filterStatus, setFilterStatus] = useState("الكل");
  const [filterType, setFilterType] = useState("الكل");
  const [filterGrade, setFilterGrade] = useState("الكل");
  const [filterTeacher, setFilterTeacher] = useState("الكل");
  const [walletAmount, setWalletAmount] = useState(0);
  const [banReason, setBanReason] = useState("");

  // ✅ بيانات المدرسين
  const teachers = [
    { id: 1, name: "أ. أحمد محمد", subject: "الرياضيات" },
    { id: 2, name: "أ. ياسمين عبدالله", subject: "الفيزياء" },
    { id: 3, name: "أ. محمود حسين", subject: "الكيمياء" },
    { id: 4, name: "أ. نورهان علي", subject: "الأحياء" },
    { id: 5, name: "أ. خالد إبراهيم", subject: "اللغة العربية" },
    { id: 6, name: "أ. سارة محمود", subject: "اللغة الإنجليزية" },
  ];

  // ✅ بيانات الطلاب
  const [students, setStudents] = useState([
    { 
      id: 1, name: "أحمد محمد علي", email: "ahmed@email.com", phone: "0123456789",
      parentPhone: "0112345678", grade: "الصف الثالث الثانوي", section: "علمي علوم",
      school: "مدرسة النصر الثانوية", type: "online", status: "active",
      joinDate: "01/01/2025", wallet: 150, courses: 3,
      teacher: "أ. أحمد محمد", subject: "الرياضيات", image: "A"
    },
    { 
      id: 2, name: "نورهان علي حسن", email: "nourhan@email.com", phone: "0123456788",
      parentPhone: "0112345679", grade: "الصف الثالث الثانوي", section: "أدبي",
      school: "مدرسة الأهرام الثانوية", type: "online", status: "active",
      joinDate: "15/02/2025", wallet: 250, courses: 2,
      teacher: "أ. ياسمين عبدالله", subject: "الفيزياء", image: "N"
    },
    { 
      id: 3, name: "محمود حسن إبراهيم", email: "mahmoud@email.com", phone: "0123456787",
      parentPhone: "0112345670", grade: "الصف الثاني الثانوي", section: "علمي رياضة",
      school: "مدرسة السلام الثانوية", type: "center", status: "inactive",
      joinDate: "10/03/2025", wallet: 0, courses: 0,
      teacher: "أ. محمود حسين", subject: "الكيمياء", image: "M",
      banReason: "مخالفة قواعد الاستخدام", centerId: "C-2025-003"
    },
    { 
      id: 4, name: "سارة محمود عبدالله", email: "sara@email.com", phone: "0123456786",
      parentPhone: "0112345671", grade: "الصف الثالث الثانوي", section: "علمي علوم",
      school: "مدرسة النيل الثانوية", type: "center", status: "pending",
      joinDate: "20/04/2025", wallet: 100, courses: 1,
      teacher: "أ. أحمد محمد", subject: "الرياضيات", image: "S",
      centerId: "C-2025-004"
    },
  ]);

  const grades = ["الكل", "الصف الأول الثانوي", "الصف الثاني الثانوي", "الصف الثالث الثانوي"];

  // ✅ فلترة الطلاب
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.includes(searchTerm) || 
                          student.email.includes(searchTerm) ||
                          student.phone.includes(searchTerm);
    const matchesStatus = filterStatus === "الكل" || student.status === filterStatus;
    const matchesType = filterType === "الكل" || student.type === filterType;
    const matchesGrade = filterGrade === "الكل" || student.grade === filterGrade;
    const matchesTeacher = filterTeacher === "الكل" || student.teacher === filterTeacher;
    return matchesSearch && matchesStatus && matchesType && matchesGrade && matchesTeacher;
  });

  // ✅ إضافة طالب
  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    const name = formData.get('name') as string || "طالب جديد";
    const type = formData.get('type') as string || "online";
    
    const newStudent = {
      id: students.length + 1,
      name: name,
      email: formData.get('email') as string || `${name.replace(/\s/g, '.').toLowerCase()}@slash.com`,
      phone: formData.get('phone') as string || "",
      parentPhone: formData.get('parentPhone') as string || "",
      grade: formData.get('grade') as string || "الصف الثالث الثانوي",
      section: formData.get('section') as string || "علمي علوم",
      school: formData.get('school') as string || "",
      type: type,
      status: "pending",
      joinDate: new Date().toLocaleDateString('ar-EG'),
      wallet: 0,
      courses: 0,
      teacher: formData.get('teacher') as string || "",
      subject: formData.get('subject') as string || "",
      image: name.charAt(0),
      centerId: type === 'center' ? `C-${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}` : null
    };
    
    setStudents([...students, newStudent]);
    setShowAddModal(false);
    alert("✅ تم إضافة الطالب بنجاح!");
  };

  // ✅ حذف طالب
  const handleDeleteStudent = (id: number) => {
    if (window.confirm("هل أنت متأكد من حذف هذا الطالب؟")) {
      setStudents(students.filter(student => student.id !== id));
      alert("✅ تم حذف الطالب بنجاح!");
    }
  };

  // ✅ حظر طالب
  const handleBanStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedStudent) {
      const updatedStudents = students.map(s => 
        s.id === selectedStudent.id 
          ? { ...s, status: "inactive", banReason: banReason || "تم الحظر من قبل الإدارة" }
          : s
      );
      setStudents(updatedStudents);
    }
    setShowBanModal(false);
    setBanReason("");
    alert("✅ تم حظر الطالب بنجاح!");
  };

  // ✅ إلغاء حظر طالب
  const handleUnbanStudent = (studentId: number) => {
    if (window.confirm("هل أنت متأكد من إلغاء حظر هذا الطالب؟")) {
      const updatedStudents = students.map(s => 
        s.id === studentId 
          ? { ...s, status: "active", banReason: undefined }
          : s
      );
      setStudents(updatedStudents);
      alert("✅ تم إلغاء حظر الطالب بنجاح!");
    }
  };

  // ✅ إضافة رصيد محفظة
  const handleAddWallet = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedStudent && walletAmount > 0) {
      const updatedStudents = students.map(s => 
        s.id === selectedStudent.id 
          ? { ...s, wallet: s.wallet + walletAmount }
          : s
      );
      setStudents(updatedStudents);
      setShowWalletModal(false);
      setWalletAmount(0);
      alert(`✅ تم إضافة ${walletAmount} جنيه إلى محفظة ${selectedStudent.name}`);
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
                <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>👨‍🎓 إدارة الطلاب</h1>
                <p className={`text-sm ${colors.textMuted}`}>إدارة كاملة لبيانات الطلاب</p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30"
              >
                <Plus className="w-5 h-5" />
                إضافة طالب
              </button>
            </div>

            {/* بحث وفلاتر */}
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex-1 min-w-[200px]">
                <div className="relative">
                  <Search className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                  <input
                    type="text"
                    placeholder="ابحث عن طالب..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={`w-full p-3.5 pr-12 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
              </div>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className={`p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"}`}
              >
                <option>الكل</option><option>active</option><option>inactive</option><option>pending</option>
              </select>

              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className={`p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"}`}
              >
                <option>الكل</option><option>online</option><option>center</option>
              </select>

              <select
                value={filterGrade}
                onChange={(e) => setFilterGrade(e.target.value)}
                className={`p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"}`}
              >
                {grades.map((grade) => (<option key={grade} value={grade}>{grade}</option>))}
              </select>

              <select
                value={filterTeacher}
                onChange={(e) => setFilterTeacher(e.target.value)}
                className={`p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"}`}
              >
                <option>الكل</option>
                {teachers.map((t) => (<option key={t.id} value={t.name}>{t.name}</option>))}
              </select>

              <button 
                onClick={() => {
                  setSearchTerm("");
                  setFilterStatus("الكل");
                  setFilterType("الكل");
                  setFilterGrade("الكل");
                  setFilterTeacher("الكل");
                }}
                className="px-6 py-3.5 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-500/20 transition"
              >
                مسح الكل
              </button>
            </div>

            <div className={`text-sm mb-4 ${colors.textMuted}`}>
              عرض {filteredStudents.length} طالب
            </div>

            {/* جدول الطلاب */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className={`border-b ${colors.border}`}>
                  <tr className={`text-sm ${colors.textMuted}`}>
                    <th className="text-right p-4">#</th>
                    <th className="text-right p-4">الطالب</th>
                    <th className="text-right p-4">النوع</th>
                    <th className="text-right p-4">المدرس</th>
                    <th className="text-right p-4">المادة</th>
                    <th className="text-right p-4">الصف</th>
                    <th className="text-right p-4">المحفظة</th>
                    <th className="text-right p-4">الحالة</th>
                    <th className="text-right p-4">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id} className={`border-b ${colors.border} hover:bg-purple-500/5 transition`}>
                      <td className="p-4 text-sm text-gray-400">{student.id}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold">
                            {student.image}
                          </div>
                          <div>
                            <span className={`font-medium ${colors.text}`}>{student.name}</span>
                            <p className={`text-xs ${colors.textMuted}`}>{student.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className={`p-4 text-sm ${colors.text}`}>
                        <span className={`text-xs px-2 py-1 rounded-full ${student.type === 'online' ? 'bg-blue-500/20 text-blue-400' : 'bg-purple-500/20 text-purple-400'}`}>
                          {student.type === 'online' ? '💻 أونلاين' : '🏫 سنتر'}
                        </span>
                      </td>
                      <td className={`p-4 text-sm ${colors.text}`}>{student.teacher || '-'}</td>
                      <td className={`p-4 text-sm ${colors.text}`}>{student.subject || '-'}</td>
                      <td className={`p-4 text-sm ${colors.text}`}>{student.grade}</td>
                      <td className={`p-4 text-sm font-bold ${colors.price}`}>{student.wallet} جنيه</td>
                      <td className="p-4">
                        <span className={`text-xs px-3 py-1 rounded-full ${
                          student.status === 'active' ? 'bg-green-500/20 text-green-400' :
                          student.status === 'inactive' ? 'bg-red-500/20 text-red-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {student.status === 'active' ? '✅ نشط' :
                           student.status === 'inactive' ? '❌ محظور' :
                           '⏳ قيد المراجعة'}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => {
                              setSelectedStudent(student);
                              setShowEditModal(true);
                            }}
                            className="p-2 rounded-lg hover:bg-purple-500/20 transition text-purple-400"
                            title="تعديل"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedStudent(student);
                              setShowWalletModal(true);
                            }}
                            className="p-2 rounded-lg hover:bg-green-500/20 transition text-green-400"
                            title="إضافة رصيد"
                          >
                            <Wallet className="w-4 h-4" />
                          </button>
                          {student.status === 'active' ? (
                            <button
                              onClick={() => {
                                setSelectedStudent(student);
                                setShowBanModal(true);
                              }}
                              className="p-2 rounded-lg hover:bg-red-500/20 transition text-red-400"
                              title="حظر"
                            >
                              <Ban className="w-4 h-4" />
                            </button>
                          ) : student.status === 'inactive' ? (
                            <button
                              onClick={() => handleUnbanStudent(student.id)}
                              className="p-2 rounded-lg hover:bg-green-500/20 transition text-green-400"
                              title="إلغاء الحظر"
                            >
                              <RefreshCw className="w-4 h-4" />
                            </button>
                          ) : null}
                          <button 
                            onClick={() => handleDeleteStudent(student.id)}
                            className="p-2 rounded-lg hover:bg-red-500/20 transition text-red-400"
                            title="حذف"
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

      {/* ✅ نافذة إضافة طالب */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border ${colors.border} ${colors.glass} p-6 sm:p-8 ${isDark ? "bg-gray-900/95" : "bg-white/95"}`}
          >
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 left-4 p-2 rounded-full hover:bg-purple-500/20 transition"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>

            <div className="text-right mb-6">
              <h2 className={`text-2xl font-bold ${colors.text}`}>➕ إضافة طالب جديد</h2>
              <p className={`text-sm ${colors.textMuted}`}>أدخل بيانات الطالب</p>
            </div>

            <form onSubmit={handleAddStudent} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الاسم كاملاً</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="أحمد محمد علي"
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                    required
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>البريد الإلكتروني</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="student@email.com"
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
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
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>رقم ولي الأمر</label>
                  <input
                    type="tel"
                    name="parentPhone"
                    placeholder="0112345678"
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>المدرسة</label>
                  <input
                    type="text"
                    name="school"
                    placeholder="مدرسة النصر الثانوية"
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>العنوان</label>
                  <input
                    type="text"
                    name="address"
                    placeholder="القاهرة - مدينة نصر"
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>المدرس</label>
                  <select name="teacher" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                    <option value="">اختر المدرس</option>
                    {teachers.map((t) => (<option key={t.id} value={t.name}>{t.name}</option>))}
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>المادة</label>
                  <select name="subject" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                    <option value="">اختر المادة</option>
                    <option>الرياضيات</option><option>الفيزياء</option><option>الكيمياء</option>
                    <option>الأحياء</option><option>اللغة العربية</option><option>اللغة الإنجليزية</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>نوع الطالب</label>
                <select name="type" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                  <option value="online">💻 أونلاين</option>
                  <option value="center">🏫 سنتر</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30"
                >
                  إضافة الطالب 🚀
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

      {/* ✅ نافذة تعديل طالب */}
      {showEditModal && selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border ${colors.border} ${colors.glass} p-6 sm:p-8 ${isDark ? "bg-gray-900/95" : "bg-white/95"}`}
          >
            <button
              onClick={() => setShowEditModal(false)}
              className="absolute top-4 left-4 p-2 rounded-full hover:bg-purple-500/20 transition"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>

            <div className="text-right mb-6">
              <h2 className={`text-2xl font-bold ${colors.text}`}>✏️ تعديل الطالب</h2>
              <p className={`text-sm ${colors.textMuted}`}>تعديل بيانات الطالب</p>
            </div>

            <form onSubmit={handleEditStudent} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الاسم</label>
                  <input
                    type="text"
                    name="name"
                    defaultValue={selectedStudent.name}
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                    required
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>البريد الإلكتروني</label>
                  <input
                    type="email"
                    name="email"
                    defaultValue={selectedStudent.email}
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
                    defaultValue={selectedStudent.phone}
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>رقم ولي الأمر</label>
                  <input
                    type="tel"
                    name="parentPhone"
                    defaultValue={selectedStudent.parentPhone}
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>المدرسة</label>
                  <input
                    type="text"
                    name="school"
                    defaultValue={selectedStudent.school}
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>العنوان</label>
                  <input
                    type="text"
                    name="address"
                    defaultValue={selectedStudent.address}
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الصف الدراسي</label>
                  <select name="grade" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                    <option selected={selectedStudent.grade === "الصف الأول الثانوي"}>الصف الأول الثانوي</option>
                    <option selected={selectedStudent.grade === "الصف الثاني الثانوي"}>الصف الثاني الثانوي</option>
                    <option selected={selectedStudent.grade === "الصف الثالث الثانوي"}>الصف الثالث الثانوي</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الشعبة</label>
                  <select name="section" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                    <option selected={selectedStudent.section === "علمي علوم"}>علمي علوم</option>
                    <option selected={selectedStudent.section === "علمي رياضة"}>علمي رياضة</option>
                    <option selected={selectedStudent.section === "أدبي"}>أدبي</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>المدرس</label>
                  <select name="teacher" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                    <option value={selectedStudent.teacher}>{selectedStudent.teacher}</option>
                    {teachers.map((t) => (<option key={t.id} value={t.name}>{t.name}</option>))}
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>المادة</label>
                  <select name="subject" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                    <option value={selectedStudent.subject}>{selectedStudent.subject}</option>
                    <option>الرياضيات</option><option>الفيزياء</option><option>الكيمياء</option>
                    <option>الأحياء</option><option>اللغة العربية</option><option>اللغة الإنجليزية</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الحالة</label>
                <select name="status" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                  <option value="active" selected={selectedStudent.status === 'active'}>✅ نشط</option>
                  <option value="inactive" selected={selectedStudent.status === 'inactive'}>❌ محظور</option>
                  <option value="pending" selected={selectedStudent.status === 'pending'}>⏳ قيد المراجعة</option>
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

      {/* ✅ نافذة إضافة رصيد محفظة */}
      {showWalletModal && selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`relative w-full max-w-md rounded-2xl border ${colors.border} ${colors.glass} p-6 sm:p-8 ${isDark ? "bg-gray-900/95" : "bg-white/95"}`}
          >
            <button
              onClick={() => {
                setShowWalletModal(false);
                setWalletAmount(0);
              }}
              className="absolute top-4 left-4 p-2 rounded-full hover:bg-purple-500/20 transition"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>

            <div className="text-right mb-6">
              <h2 className={`text-2xl font-bold ${colors.text}`}>💰 إضافة رصيد محفظة</h2>
              <p className={`text-sm ${colors.textMuted}`}>
                إضافة رصيد إلى محفظة <span className="text-purple-400">{selectedStudent.name}</span>
              </p>
            </div>

            <form onSubmit={handleAddWallet} className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>المبلغ (جنيه)</label>
                <input
                  type="number"
                  min="1"
                  placeholder="100"
                  value={walletAmount}
                  onChange={(e) => setWalletAmount(parseInt(e.target.value) || 0)}
                  className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  required
                />
              </div>

              <div className={`p-3 rounded-xl ${isDark ? "bg-purple-500/10 border border-purple-500/20" : "bg-purple-100/50 border border-purple-200"} flex items-center gap-2`}>
                <AlertCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                <p className={`text-xs ${colors.textMuted}`}>سيتم إضافة المبلغ إلى محفظة الطالب فوراً</p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30"
                >
                  إضافة الرصيد 💰
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowWalletModal(false);
                    setWalletAmount(0);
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

      {/* ✅ نافذة حظر طالب */}
      {showBanModal && selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`relative w-full max-w-md rounded-2xl border ${colors.border} ${colors.glass} p-6 sm:p-8 ${isDark ? "bg-gray-900/95" : "bg-white/95"}`}
          >
            <button
              onClick={() => {
                setShowBanModal(false);
                setBanReason("");
              }}
              className="absolute top-4 left-4 p-2 rounded-full hover:bg-purple-500/20 transition"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>

            <div className="text-right mb-6">
              <h2 className={`text-2xl font-bold ${colors.text}`}>🚫 حظر الطالب</h2>
              <p className={`text-sm ${colors.textMuted}`}>
                حظر الطالب <span className="text-purple-400">{selectedStudent.name}</span>
              </p>
            </div>

            <form onSubmit={handleBanStudent} className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>سبب الحظر</label>
                <textarea
                  rows={3}
                  placeholder="أدخل سبب حظر الطالب..."
                  value={banReason}
                  onChange={(e) => setBanReason(e.target.value)}
                  className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  required
                />
              </div>

              <div className={`p-3 rounded-xl ${isDark ? "bg-red-500/10 border border-red-500/20" : "bg-red-100/50 border border-red-200"} flex items-center gap-2`}>
                <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                <p className={`text-xs ${colors.textMuted}`}>سيتم تعطيل حساب الطالب ومنعه من الدخول</p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 transition"
                >
                  حظر الطالب 🚫
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowBanModal(false);
                    setBanReason("");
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

export default AdminStudents;
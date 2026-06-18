// ============================================
// 3️⃣ AdminPackages.tsx (إدارة الباقات - النسخة النهائية)
// ============================================
import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Plus, Edit2, Trash2, Search, X, Check,
  Package, ChevronLeft, Save, AlertCircle, Filter,
  Users, Star, Calendar, Clock, DollarSign,
  Tag, Percent, BookOpen, Link as LinkIcon,
  PlusCircle, MinusCircle, Image, Upload,
  School, GraduationCap, User
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import AdminSidebar from "../components/layout/AdminSidebar";

function AdminPackages() {
  const [isDark, setIsDark] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<any>(null);
  const [filterStatus, setFilterStatus] = useState("الكل");
  const [selectedCourses, setSelectedCourses] = useState<number[]>([]);
  const [selectedGrades, setSelectedGrades] = useState<string[]>([]);
  const [selectedTeacher, setSelectedTeacher] = useState<string>("");
  const [packageImage, setPackageImage] = useState<string>("");
  const [packageImageFile, setPackageImageFile] = useState<File | null>(null);

  // ✅ بيانات المدرسين
  const teachers = [
    { id: 1, name: "أ. أحمد محمد", subject: "الرياضيات" },
    { id: 2, name: "أ. ياسمين عبدالله", subject: "الفيزياء" },
    { id: 3, name: "أ. محمود حسين", subject: "الكيمياء" },
    { id: 4, name: "أ. نورهان علي", subject: "الأحياء" },
    { id: 5, name: "أ. خالد إبراهيم", subject: "اللغة العربية" },
    { id: 6, name: "أ. سارة محمود", subject: "اللغة الإنجليزية" },
  ];

  // ✅ بيانات الكورسات (مع المدرس)
  const allCourses = [
    { id: 1, title: "رحلة في الفضاء التعليمي", subject: "الرياضيات", teacher: "أ. أحمد محمد", price: "199 جنيه", grade: "الصف الثالث الثانوي" },
    { id: 2, title: "اللغة الفرنسية - رحلة النجوم", subject: "اللغة الفرنسية", teacher: "أ. ياسمين عبدالله", price: "199 جنيه", grade: "الصف الثالث الثانوي" },
    { id: 3, title: "الإنجليزية - استكشاف المجرات", subject: "اللغة الإنجليزية", teacher: "أ. محمود حسين", price: "199 جنيه", grade: "الصف الثالث الثانوي" },
    { id: 4, title: "العربية - لغات الكون", subject: "اللغة العربية", teacher: "أ. نورهان علي", price: "149 جنيه", grade: "الصف الثالث الثانوي" },
    { id: 5, title: "فيزياء المركبات الفضائية", subject: "الفيزياء", teacher: "أ. خالد إبراهيم", price: "199 جنيه", grade: "الصف الثالث الثانوي" },
    { id: 6, title: "كيمياء النجوم", subject: "الكيمياء", teacher: "أ. سارة محمود", price: "149 جنيه", grade: "الصف الثاني الثانوي" },
    { id: 7, title: "الأحياء الجزيئية", subject: "الأحياء", teacher: "أ. نورهان علي", price: "149 جنيه", grade: "الصف الثاني الثانوي" },
    { id: 8, title: "تأسيس رياضيات", subject: "الرياضيات", teacher: "أ. أحمد محمد", price: "مجاني", grade: "الصف الأول الثانوي" },
  ];

  // ✅ الصفوف الدراسية المتاحة
  const availableGrades = [
    "الصف الأول الثانوي",
    "الصف الثاني الثانوي",
    "الصف الثالث الثانوي"
  ];

  // ✅ بيانات الباقات
  const [packages, setPackages] = useState([
    { 
      id: 1, 
      title: "باقة العلمي علوم", 
      description: "باقة شاملة لطلاب علمي علوم تشمل جميع المواد الأساسية",
      price: 999, 
      oldPrice: 1499,
      discount: "33%",
      subjects: 6,
      duration: "6 شهور",
      icon: "🔬",
      image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=200&fit=crop",
      courseIds: [1, 2, 3, 4, 5, 6],
      grades: ["الصف الثالث الثانوي"],
      teacher: "أ. أحمد محمد",
      students: 1250,
      status: "active",
      createdAt: "01/06/2025"
    },
    { 
      id: 2, 
      title: "باقة الأدبي", 
      description: "باقة شاملة لطلاب الأدبي تشمل جميع المواد الأدبية",
      price: 799, 
      oldPrice: 1199,
      discount: "33%",
      subjects: 4,
      duration: "6 شهور",
      icon: "📖",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=200&fit=crop",
      courseIds: [2, 3, 4],
      grades: ["الصف الثالث الثانوي"],
      teacher: "أ. ياسمين عبدالله",
      students: 980,
      status: "active",
      createdAt: "05/06/2025"
    },
    { 
      id: 3, 
      title: "باقة الشامل السنوية", 
      description: "باقة شاملة لكل المواد ولمدة عام كامل",
      price: 1999, 
      oldPrice: 2999,
      discount: "33%",
      subjects: 12,
      duration: "12 شهر",
      icon: "🌟",
      image: "https://images.unsplash.com/photo-1588072432836-f100ac4a6a1d?w=400&h=200&fit=crop",
      courseIds: [1, 2, 3, 4, 5, 6, 7, 8],
      grades: ["الصف الأول الثانوي", "الصف الثاني الثانوي", "الصف الثالث الثانوي"],
      teacher: "أ. محمود حسين",
      students: 2100,
      status: "inactive",
      createdAt: "10/06/2025"
    },
  ]);

  // ✅ جلب الكورسات المختارة في الباقة
  const getSelectedCourses = (courseIds: number[]) => {
    return allCourses.filter(c => courseIds.includes(c.id));
  };

  // ✅ تبديل اختيار كورس
  const toggleCourseSelection = (courseId: number) => {
    if (selectedCourses.includes(courseId)) {
      setSelectedCourses(selectedCourses.filter(id => id !== courseId));
    } else {
      setSelectedCourses([...selectedCourses, courseId]);
    }
  };

  // ✅ تبديل اختيار صف دراسي
  const toggleGradeSelection = (grade: string) => {
    if (selectedGrades.includes(grade)) {
      setSelectedGrades(selectedGrades.filter(g => g !== grade));
    } else {
      setSelectedGrades([...selectedGrades, grade]);
    }
  };

  // ✅ معالجة رفع الصورة
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPackageImageFile(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        setPackageImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // ✅ إضافة باقة
  const handleAddPackage = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    let imageUrl = "https://images.unsplash.com/photo-1588072432836-f100ac4a6a1d?w=400&h=200&fit=crop";
    if (packageImageFile) {
      imageUrl = URL.createObjectURL(packageImageFile);
    }

    const newPackage = {
      id: packages.length + 1,
      title: formData.get('title') as string || "باقة جديدة",
      description: formData.get('description') as string || "وصف الباقة",
      price: parseInt(formData.get('price') as string) || 999,
      oldPrice: parseInt(formData.get('oldPrice') as string) || 1499,
      discount: formData.get('discount') as string || "33%",
      subjects: selectedCourses.length,
      duration: formData.get('duration') as string || "6 شهور",
      icon: formData.get('icon') as string || "📦",
      image: imageUrl,
      courseIds: selectedCourses,
      grades: selectedGrades,
      teacher: formData.get('teacher') as string || "",
      students: 0,
      status: "draft",
      createdAt: new Date().toLocaleDateString('ar-EG')
    };
    
    setPackages([...packages, newPackage]);
    setSelectedCourses([]);
    setSelectedGrades([]);
    setSelectedTeacher("");
    setPackageImage("");
    setPackageImageFile(null);
    setShowAddModal(false);
    alert("✅ تم إضافة الباقة بنجاح!");
  };

  // ✅ تعديل باقة
  const handleEditPackage = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    let imageUrl = selectedPackage.image;
    if (packageImageFile) {
      imageUrl = URL.createObjectURL(packageImageFile);
    }

    const updatedPackages = packages.map(pkg => 
      pkg.id === selectedPackage.id 
        ? {
            ...pkg,
            title: formData.get('title') as string || pkg.title,
            description: formData.get('description') as string || pkg.description,
            price: parseInt(formData.get('price') as string) || pkg.price,
            oldPrice: parseInt(formData.get('oldPrice') as string) || pkg.oldPrice,
            discount: formData.get('discount') as string || pkg.discount,
            subjects: selectedCourses.length > 0 ? selectedCourses.length : pkg.subjects,
            duration: formData.get('duration') as string || pkg.duration,
            icon: formData.get('icon') as string || pkg.icon,
            image: imageUrl,
            courseIds: selectedCourses.length > 0 ? selectedCourses : pkg.courseIds,
            grades: selectedGrades.length > 0 ? selectedGrades : pkg.grades,
            teacher: formData.get('teacher') as string || pkg.teacher,
            status: formData.get('status') as string || pkg.status
          }
        : pkg
    );
    
    setPackages(updatedPackages);
    setSelectedCourses([]);
    setSelectedGrades([]);
    setSelectedTeacher("");
    setPackageImage("");
    setPackageImageFile(null);
    setShowEditModal(false);
    alert("✅ تم تعديل الباقة بنجاح!");
  };

  // ✅ حذف باقة
  const handleDeletePackage = (id: number) => {
    if (window.confirm("هل أنت متأكد من حذف هذه الباقة؟")) {
      setPackages(packages.filter(pkg => pkg.id !== id));
      alert("✅ تم حذف الباقة بنجاح!");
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
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="text-right">
                <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>🎁 إدارة الباقات</h1>
                <p className={`text-sm ${colors.textMuted}`}>إضافة، تعديل، وحذف الباقات</p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30"
              >
                <Plus className="w-5 h-5" />
                إضافة باقة
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className={`border-b ${colors.border}`}>
                  <tr className={`text-sm ${colors.textMuted}`}>
                    <th className="text-right p-4">#</th>
                    <th className="text-right p-4">الباقة</th>
                    <th className="text-right p-4">المدرس</th>
                    <th className="text-right p-4">الصفوف</th>
                    <th className="text-right p-4">المواد</th>
                    <th className="text-right p-4">السعر</th>
                    <th className="text-right p-4">الحالة</th>
                    <th className="text-right p-4">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {packages.map((pkg) => (
                    <tr key={pkg.id} className={`border-b ${colors.border} hover:bg-purple-500/5 transition`}>
                      <td className="p-4 text-sm text-gray-400">{pkg.id}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <img src={pkg.image} alt={pkg.title} className="w-12 h-12 rounded-lg object-cover" />
                          <div>
                            <span className={`font-medium ${colors.text}`}>{pkg.title}</span>
                            <p className={`text-xs ${colors.textMuted}`}>{pkg.createdAt}</p>
                          </div>
                        </div>
                      </td>
                      <td className={`p-4 text-sm ${colors.text}`}>{pkg.teacher}</td>
                      <td className={`p-4 text-sm ${colors.text}`}>
                        {pkg.grades.map(g => (
                          <span key={g} className="text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-400 inline-block mr-1">
                            {g}
                          </span>
                        ))}
                      </td>
                      <td className={`p-4 text-sm ${colors.text}`}>{pkg.subjects}</td>
                      <td className={`p-4 text-sm ${colors.text}`}>
                        <span className={`font-bold ${colors.price}`}>{pkg.price} جنيه</span>
                      </td>
                      <td className="p-4">
                        <span className={`text-xs px-3 py-1 rounded-full ${
                          pkg.status === 'active' ? 'bg-green-500/20 text-green-400' :
                          pkg.status === 'inactive' ? 'bg-red-500/20 text-red-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {pkg.status === 'active' ? '✅ مفعل' :
                           pkg.status === 'inactive' ? '❌ غير مفعل' :
                           '📝 مسودة'}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setSelectedPackage(pkg);
                              setSelectedCourses(pkg.courseIds);
                              setSelectedGrades(pkg.grades);
                              setSelectedTeacher(pkg.teacher);
                              setShowEditModal(true);
                            }}
                            className="p-2 rounded-lg hover:bg-purple-500/20 transition text-purple-400"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeletePackage(pkg.id)}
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

      {/* ✅ نافذة إضافة باقة */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border ${colors.border} ${colors.glass} p-6 sm:p-8 ${isDark ? "bg-gray-900/95" : "bg-white/95"}`}
          >
            <button
              onClick={() => {
                setShowAddModal(false);
                setSelectedCourses([]);
                setSelectedGrades([]);
                setSelectedTeacher("");
                setPackageImage("");
                setPackageImageFile(null);
              }}
              className="absolute top-4 left-4 p-2 rounded-full hover:bg-purple-500/20 transition"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>

            <div className="text-right mb-6">
              <h2 className={`text-2xl font-bold ${colors.text}`}>➕ إضافة باقة جديدة</h2>
              <p className={`text-sm ${colors.textMuted}`}>أدخل بيانات الباقة</p>
            </div>

            <form onSubmit={handleAddPackage} className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>اسم الباقة</label>
                <input
                  type="text"
                  name="title"
                  placeholder="مثال: باقة علمي علوم"
                  className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  required
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الوصف</label>
                <textarea
                  name="description"
                  rows={2}
                  placeholder="وصف الباقة"
                  className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>السعر</label>
                  <input
                    type="number"
                    name="price"
                    placeholder="999"
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>السعر القديم</label>
                  <input
                    type="number"
                    name="oldPrice"
                    placeholder="1499"
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>المدة</label>
                  <input
                    type="text"
                    name="duration"
                    placeholder="6 شهور"
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الأيقونة</label>
                  <input
                    type="text"
                    name="icon"
                    placeholder="🔬"
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-200 border-gray-300 text-gray-900 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
              </div>

              {/* رفع الصورة */}
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>صورة الباقة</label>
                <div className={`border-2 border-dashed ${colors.border} rounded-xl p-6 text-center hover:border-purple-500 transition cursor-pointer`}>
                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    className="hidden"
                    id="package-image-upload"
                    onChange={handleImageUpload}
                  />
                  <label htmlFor="package-image-upload" className="cursor-pointer block">
                    {packageImage ? (
                      <img src={packageImage} alt="Preview" className="max-h-40 mx-auto rounded-lg" />
                    ) : (
                      <div>
                        <Upload className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                        <p className={`text-sm ${colors.textMuted}`}>اضغط لرفع صورة الباقة</p>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              {/* اختيار المدرس */}
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>المدرس</label>
                <select
                  name="teacher"
                  value={selectedTeacher}
                  onChange={(e) => setSelectedTeacher(e.target.value)}
                  className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                >
                  <option value="">اختر المدرس</option>
                  {teachers.map((teacher) => (
                    <option key={teacher.id} value={teacher.name}>
                      {teacher.name} - {teacher.subject}
                    </option>
                  ))}
                </select>
              </div>

              {/* اختيار الصفوف الدراسية */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${colors.textSecondary}`}>الصفوف الدراسية</label>
                <div className="flex flex-wrap gap-2">
                  {availableGrades.map((grade) => (
                    <button
                      key={grade}
                      type="button"
                      onClick={() => toggleGradeSelection(grade)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
                        selectedGrades.includes(grade)
                          ? "border-purple-500 bg-purple-500/20 text-purple-400"
                          : colors.border
                      }`}
                    >
                      <School className="w-4 h-4" />
                      <span className="text-sm">{grade}</span>
                      {selectedGrades.includes(grade) && <Check className="w-4 h-4 text-purple-400" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* اختيار الكورسات */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${colors.textSecondary}`}>اختر الكورسات في الباقة</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                  {allCourses.map((course) => (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => toggleCourseSelection(course.id)}
                      className={`flex items-center gap-2 p-3 rounded-xl border transition-all text-right ${
                        selectedCourses.includes(course.id)
                          ? "border-purple-500 bg-purple-500/20 text-purple-400"
                          : colors.border
                      }`}
                    >
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${selectedCourses.includes(course.id) ? "text-purple-400" : colors.text}`}>
                          {course.title}
                        </p>
                        <p className={`text-xs ${colors.textMuted}`}>{course.teacher}</p>
                      </div>
                      {selectedCourses.includes(course.id) && <Check className="w-4 h-4 text-purple-400" />}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الحالة</label>
                <select name="status" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                  <option value="active">✅ مفعل</option>
                  <option value="inactive">❌ غير مفعل</option>
                  <option value="draft">📝 مسودة</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30"
                >
                  إضافة الباقة 🚀
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setSelectedCourses([]);
                    setSelectedGrades([]);
                    setSelectedTeacher("");
                    setPackageImage("");
                    setPackageImageFile(null);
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

      {/* ✅ نافذة تعديل باقة (نفس هيكل الإضافة) */}
      {showEditModal && selectedPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border ${colors.border} ${colors.glass} p-6 sm:p-8 ${isDark ? "bg-gray-900/95" : "bg-white/95"}`}
          >
            <button
              onClick={() => {
                setShowEditModal(false);
                setSelectedCourses([]);
                setSelectedGrades([]);
                setSelectedTeacher("");
                setPackageImage("");
                setPackageImageFile(null);
              }}
              className="absolute top-4 left-4 p-2 rounded-full hover:bg-purple-500/20 transition"
            >
              <X className="w-6 h-6 text-gray-400" />
            </button>

            <div className="text-right mb-6">
              <h2 className={`text-2xl font-bold ${colors.text}`}>✏️ تعديل الباقة</h2>
              <p className={`text-sm ${colors.textMuted}`}>تعديل بيانات الباقة</p>
            </div>

            <form onSubmit={handleEditPackage} className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>اسم الباقة</label>
                <input
                  type="text"
                  name="title"
                  defaultValue={selectedPackage.title}
                  className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                  required
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الوصف</label>
                <textarea
                  name="description"
                  rows={2}
                  defaultValue={selectedPackage.description}
                  className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>السعر</label>
                  <input
                    type="number"
                    name="price"
                    defaultValue={selectedPackage.price}
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>السعر القديم</label>
                  <input
                    type="number"
                    name="oldPrice"
                    defaultValue={selectedPackage.oldPrice}
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>المدة</label>
                  <input
                    type="text"
                    name="duration"
                    defaultValue={selectedPackage.duration}
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الأيقونة</label>
                  <input
                    type="text"
                    name="icon"
                    defaultValue={selectedPackage.icon}
                    className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
              </div>

              {/* رفع الصورة (تعديل) */}
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>صورة الباقة</label>
                <div className={`border-2 border-dashed ${colors.border} rounded-xl p-6 text-center hover:border-purple-500 transition cursor-pointer`}>
                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    className="hidden"
                    id="package-image-edit"
                    onChange={handleImageUpload}
                  />
                  <label htmlFor="package-image-edit" className="cursor-pointer block">
                    {packageImage || selectedPackage.image ? (
                      <img src={packageImage || selectedPackage.image} alt="Preview" className="max-h-40 mx-auto rounded-lg" />
                    ) : (
                      <div>
                        <Upload className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                        <p className={`text-sm ${colors.textMuted}`}>اضغط لتغيير صورة الباقة</p>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              {/* اختيار المدرس */}
              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>المدرس</label>
                <select
                  name="teacher"
                  value={selectedTeacher || selectedPackage.teacher}
                  onChange={(e) => setSelectedTeacher(e.target.value)}
                  className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}
                >
                  <option value="">اختر المدرس</option>
                  {teachers.map((teacher) => (
                    <option key={teacher.id} value={teacher.name}>
                      {teacher.name} - {teacher.subject}
                    </option>
                  ))}
                </select>
              </div>

              {/* اختيار الصفوف الدراسية */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${colors.textSecondary}`}>الصفوف الدراسية</label>
                <div className="flex flex-wrap gap-2">
                  {availableGrades.map((grade) => (
                    <button
                      key={grade}
                      type="button"
                      onClick={() => toggleGradeSelection(grade)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
                        selectedGrades.includes(grade)
                          ? "border-purple-500 bg-purple-500/20 text-purple-400"
                          : colors.border
                      }`}
                    >
                      <School className="w-4 h-4" />
                      <span className="text-sm">{grade}</span>
                      {selectedGrades.includes(grade) && <Check className="w-4 h-4 text-purple-400" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* اختيار الكورسات */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${colors.textSecondary}`}>اختر الكورسات في الباقة</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                  {allCourses.map((course) => (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => toggleCourseSelection(course.id)}
                      className={`flex items-center gap-2 p-3 rounded-xl border transition-all text-right ${
                        selectedCourses.includes(course.id)
                          ? "border-purple-500 bg-purple-500/20 text-purple-400"
                          : colors.border
                      }`}
                    >
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${selectedCourses.includes(course.id) ? "text-purple-400" : colors.text}`}>
                          {course.title}
                        </p>
                        <p className={`text-xs ${colors.textMuted}`}>{course.teacher}</p>
                      </div>
                      {selectedCourses.includes(course.id) && <Check className="w-4 h-4 text-purple-400" />}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-1.5 ${colors.textSecondary}`}>الحالة</label>
                <select name="status" className={`w-full p-3.5 rounded-xl border ${isDark ? "bg-gray-800 border-purple-500/30 text-white" : "bg-gray-200 border-gray-300 text-gray-900"} focus:border-purple-500 focus:outline-none transition-all`}>
                  <option value="active" selected={selectedPackage.status === 'active'}>✅ مفعل</option>
                  <option value="inactive" selected={selectedPackage.status === 'inactive'}>❌ غير مفعل</option>
                  <option value="draft" selected={selectedPackage.status === 'draft'}>📝 مسودة</option>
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
                    setSelectedCourses([]);
                    setSelectedGrades([]);
                    setSelectedTeacher("");
                    setPackageImage("");
                    setPackageImageFile(null);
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

export default AdminPackages;
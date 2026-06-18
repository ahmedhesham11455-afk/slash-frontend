import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Plus, Edit2, Trash2, Search, X, Check,
  Video, FileText, BookOpen, ChevronLeft,
  Save, AlertCircle, Filter, Calendar,
  Clock, Link as LinkIcon, Upload,
  Play, File, Award, Clipboard
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import AdminSidebar from "../components/layout/AdminSidebar";

function AdminContent() {
  const [isDark, setIsDark] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("videos");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [filterCourse, setFilterCourse] = useState("الكل");

  // ✅ بيانات المحتوى (مؤقتة)
  const contentData = {
    videos: [
      { id: 1, title: "الدرس الأول - مقدمة في الفيزياء", course: "فيزياء المركبات الفضائية", week: "الأسبوع الأول", duration: "45 دقيقة", views: 120, status: "active", date: "01/06/2025" },
      { id: 2, title: "الدرس الثاني - قوانين نيوتن", course: "فيزياء المركبات الفضائية", week: "الأسبوع الأول", duration: "50 دقيقة", views: 95, status: "active", date: "03/06/2025" },
      { id: 3, title: "الدرس الثالث - الطاقة الحركية", course: "فيزياء المركبات الفضائية", week: "الأسبوع الثاني", duration: "40 دقيقة", views: 78, status: "draft", date: "05/06/2025" },
    ],
    exams: [
      { id: 1, title: "امتحان الفصل الأول", course: "فيزياء المركبات الفضائية", week: "الأسبوع الأول", questions: 20, duration: "60 دقيقة", status: "active", date: "02/06/2025" },
      { id: 2, title: "امتحان منتصف الفصل", course: "فيزياء المركبات الفضائية", week: "الأسبوع الثاني", questions: 15, duration: "45 دقيقة", status: "active", date: "06/06/2025" },
    ],
    assignments: [
      { id: 1, title: "حل مسائل الفصل الأول", course: "فيزياء المركبات الفضائية", week: "الأسبوع الأول", deadline: "10/06/2025", submissions: 45, status: "active", date: "01/06/2025" },
      { id: 2, title: "تقرير عن قوانين نيوتن", course: "فيزياء المركبات الفضائية", week: "الأسبوع الأول", deadline: "12/06/2025", submissions: 32, status: "active", date: "03/06/2025" },
    ],
    files: [
      { id: 1, title: "ملزمة الفصل الأول", course: "فيزياء المركبات الفضائية", week: "الأسبوع الأول", type: "PDF", size: "2.4 MB", downloads: 89, status: "active", date: "01/06/2025" },
      { id: 2, title: "شرح قوانين نيوتن", course: "فيزياء المركبات الفضائية", week: "الأسبوع الأول", type: "PPT", size: "1.8 MB", downloads: 67, status: "active", date: "03/06/2025" },
    ]
  };

  const getCurrentData = () => {
    switch(activeTab) {
      case 'videos': return contentData.videos;
      case 'exams': return contentData.exams;
      case 'assignments': return contentData.assignments;
      case 'files': return contentData.files;
      default: return [];
    }
  };

  const getTabIcon = (tab: string) => {
    switch(tab) {
      case 'videos': return <Video className="w-4 h-4" />;
      case 'exams': return <Award className="w-4 h-4" />;
      case 'assignments': return <Clipboard className="w-4 h-4" />;
      case 'files': return <File className="w-4 h-4" />;
      default: return null;
    }
  };

  const getTabLabel = (tab: string) => {
    switch(tab) {
      case 'videos': return 'فيديوهات';
      case 'exams': return 'امتحانات';
      case 'assignments': return 'واجبات';
      case 'files': return 'ملفات';
      default: return '';
    }
  };

  const filteredData = getCurrentData().filter(item =>
    item.title.includes(searchTerm) || item.course.includes(searchTerm)
  );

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
                <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>📚 إدارة المحتوى</h1>
                <p className={`text-sm ${colors.textMuted}`}>إدارة الفيديوهات، الامتحانات، الواجبات، والملفات</p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30"
              >
                <Plus className="w-5 h-5" />
                إضافة {getTabLabel(activeTab)}
              </button>
            </div>

            {/* التبويبات */}
            <div className="flex flex-wrap gap-2 mb-6">
              {['videos', 'exams', 'assignments', 'files'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all ${
                    activeTab === tab
                      ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30"
                      : isDark 
                        ? "bg-gray-800 text-gray-400 hover:bg-gray-700" 
                        : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                  }`}
                >
                  {getTabIcon(tab)}
                  {getTabLabel(tab)}
                </button>
              ))}
            </div>

            {/* بحث وفلاتر */}
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex-1 min-w-[200px]">
                <div className="relative">
                  <Search className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                  <input
                    type="text"
                    placeholder={`ابحث عن ${getTabLabel(activeTab)}...`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={`w-full p-3.5 pr-12 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                  />
                </div>
              </div>

              <select
                value={filterCourse}
                onChange={(e) => setFilterCourse(e.target.value)}
                className={`p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"} focus:border-purple-500 focus:outline-none transition-all`}
              >
                <option>الكل</option>
                <option>فيزياء المركبات الفضائية</option>
                <option>الرياضيات المتقدمة</option>
              </select>

              <button 
                onClick={() => {
                  setSearchTerm("");
                  setFilterCourse("الكل");
                }}
                className="px-6 py-3.5 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-500/20 transition"
              >
                مسح الكل
              </button>
            </div>

            <div className={`text-sm mb-4 ${colors.textMuted}`}>
              عرض {filteredData.length} {getTabLabel(activeTab)}
            </div>

            {/* جدول المحتوى */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className={`border-b ${colors.border}`}>
                  <tr className={`text-sm ${colors.textMuted}`}>
                    <th className="text-right p-4">#</th>
                    <th className="text-right p-4">العنوان</th>
                    <th className="text-right p-4">الكورس</th>
                    <th className="text-right p-4">الأسبوع</th>
                    {activeTab === 'videos' && <th className="text-right p-4">المدة</th>}
                    {activeTab === 'videos' && <th className="text-right p-4">المشاهدات</th>}
                    {activeTab === 'exams' && <th className="text-right p-4">الأسئلة</th>}
                    {activeTab === 'exams' && <th className="text-right p-4">المدة</th>}
                    {activeTab === 'assignments' && <th className="text-right p-4">الموعد النهائي</th>}
                    {activeTab === 'assignments' && <th className="text-right p-4">التسليمات</th>}
                    {activeTab === 'files' && <th className="text-right p-4">النوع</th>}
                    {activeTab === 'files' && <th className="text-right p-4">التحميلات</th>}
                    <th className="text-right p-4">الحالة</th>
                    <th className="text-right p-4">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((item: any) => (
                    <tr key={item.id} className={`border-b ${colors.border} hover:bg-purple-500/5 transition`}>
                      <td className="p-4 text-sm text-gray-400">{item.id}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          {activeTab === 'videos' && <Play className="w-4 h-4 text-purple-400" />}
                          {activeTab === 'exams' && <Award className="w-4 h-4 text-purple-400" />}
                          {activeTab === 'assignments' && <Clipboard className="w-4 h-4 text-purple-400" />}
                          {activeTab === 'files' && <File className="w-4 h-4 text-purple-400" />}
                          <span className={`font-medium ${colors.text}`}>{item.title}</span>
                        </div>
                      </td>
                      <td className={`p-4 text-sm ${colors.text}`}>{item.course}</td>
                      <td className={`p-4 text-sm ${colors.text}`}>{item.week}</td>
                      {activeTab === 'videos' && <td className={`p-4 text-sm ${colors.text}`}>{item.duration}</td>}
                      {activeTab === 'videos' && <td className={`p-4 text-sm ${colors.text}`}>{item.views}</td>}
                      {activeTab === 'exams' && <td className={`p-4 text-sm ${colors.text}`}>{item.questions}</td>}
                      {activeTab === 'exams' && <td className={`p-4 text-sm ${colors.text}`}>{item.duration}</td>}
                      {activeTab === 'assignments' && <td className={`p-4 text-sm ${colors.text}`}>{item.deadline}</td>}
                      {activeTab === 'assignments' && <td className={`p-4 text-sm ${colors.text}`}>{item.submissions}</td>}
                      {activeTab === 'files' && <td className={`p-4 text-sm ${colors.text}`}>{item.type}</td>}
                      {activeTab === 'files' && <td className={`p-4 text-sm ${colors.text}`}>{item.downloads}</td>}
                      <td className="p-4">
                        <span className={`text-xs px-3 py-1 rounded-full ${
                          item.status === 'active' ? 'bg-green-500/20 text-green-400' :
                          item.status === 'inactive' ? 'bg-red-500/20 text-red-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {item.status === 'active' ? '✅ مفعل' :
                           item.status === 'inactive' ? '❌ غير مفعل' :
                           '📝 مسودة'}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setSelectedItem(item);
                              setShowEditModal(true);
                            }}
                            className="p-2 rounded-lg hover:bg-purple-500/20 transition text-purple-400"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button className="p-2 rounded-lg hover:bg-red-500/20 transition text-red-400">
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

      <Footer isDark={isDark} />
    </div>
  );
}

export default AdminContent;
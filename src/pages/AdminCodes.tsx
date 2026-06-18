import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Plus, Edit2, Trash2, Search, X, Check,
  Code, ChevronLeft, Save, AlertCircle, 
  Filter, Calendar, Clock, Copy, Link,
  Tag, Gift, Users, BookOpen, Hash,
  DollarSign, Percent, Shield, Key
} from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function AdminCodes() {
  const [isDark, setIsDark] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedCode, setSelectedCode] = useState<any>(null);
  const [filterType, setFilterType] = useState("الكل");
  const [filterStatus, setFilterStatus] = useState("الكل");

  // بيانات الأكواد (مؤقتة)
  const [codes, setCodes] = useState([
    { 
      id: 1, 
      code: "SLASH-2025-001", 
      type: "course",
      typeLabel: "كورس",
      value: "المراجعة النهائية في الفيزياء",
      usageLimit: 50,
      usedCount: 35,
      expiryDate: "30/06/2025",
      status: "active",
      createdAt: "01/06/2025",
      createdBy: "الإدارة"
    },
    { 
      id: 2, 
      code: "SLASH-2025-002", 
      type: "lesson",
      typeLabel: "حصة",
      value: "حصة مجانية في الرياضيات",
      usageLimit: 20,
      usedCount: 12,
      expiryDate: "25/06/2025",
      status: "active",
      createdAt: "05/06/2025",
      createdBy: "الإدارة"
    },
    { 
      id: 3, 
      code: "SLASH-2025-003", 
      type: "discount",
      typeLabel: "خصم",
      value: "خصم 50 جنيه",
      usageLimit: 100,
      usedCount: 45,
      expiryDate: "15/07/2025",
      status: "active",
      createdAt: "10/06/2025",
      createdBy: "الإدارة"
    },
    { 
      id: 4, 
      code: "SLASH-2025-004", 
      type: "wallet",
      typeLabel: "شحن",
      value: "شحن 100 جنيه",
      usageLimit: 30,
      usedCount: 30,
      expiryDate: "20/06/2025",
      status: "expired",
      createdAt: "15/05/2025",
      createdBy: "الإدارة"
    },
    { 
      id: 5, 
      code: "SLASH-2025-005", 
      type: "center",
      typeLabel: "سنتر",
      value: "كود سنتر القاهرة",
      usageLimit: 200,
      usedCount: 180,
      expiryDate: "31/12/2025",
      status: "inactive",
      createdAt: "01/01/2025",
      createdBy: "الإدارة"
    },
  ]);

  const filteredCodes = codes.filter(code => {
    const matchesSearch = code.code.includes(searchTerm) || code.value.includes(searchTerm);
    const matchesType = filterType === "الكل" || code.type === filterType;
    const matchesStatus = filterStatus === "الكل" || code.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleAddCode = (e: React.FormEvent) => {
    e.preventDefault();
    setCodes([...codes, { 
      id: codes.length + 1, 
      code: `SLASH-2025-${String(codes.length + 1).padStart(3, '0')}`,
      type: "course",
      typeLabel: "كورس",
      value: "كورس جديد",
      usageLimit: 50,
      usedCount: 0,
      expiryDate: new Date().toLocaleDateString('ar-EG'),
      status: "active",
      createdAt: new Date().toLocaleDateString('ar-EG'),
      createdBy: "الإدارة"
    }]);
    setShowAddModal(false);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    // يمكن إضافة إشعار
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
              <div className="flex items-center gap-3">
                <Link to="/dashboard/admin">
                  <button className={`p-2 rounded-xl border ${colors.border} hover:bg-purple-500/10 transition`}>
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                </Link>
                <div>
                  <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>🎟️ إدارة الأكواد</h1>
                  <p className={`text-sm ${colors.textMuted}`}>إنشاء وإدارة أكواد السناتر والحصص والكورسات</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:scale-105 transition-transform shadow-lg shadow-purple-500/30"
            >
              <Plus className="w-5 h-5" />
              إنشاء كود
            </button>
          </div>

          {/* بحث وفلاتر */}
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className={`absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-300"}`} />
                <input
                  type="text"
                  placeholder="ابحث عن كود..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full p-3.5 pr-12 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white placeholder-gray-500" : "bg-gray-700/50 border-purple-400/30 text-gray-100 placeholder-gray-400"} focus:border-purple-500 focus:outline-none transition-all`}
                />
              </div>
            </div>

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className={`p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"} focus:border-purple-500 focus:outline-none transition-all`}
            >
              <option>الكل</option>
              <option>course</option>
              <option>lesson</option>
              <option>discount</option>
              <option>wallet</option>
              <option>center</option>
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className={`p-3.5 rounded-xl border ${isDark ? "bg-gray-900/50 border-purple-500/30 text-white" : "bg-gray-700/50 border-purple-400/30 text-gray-100"} focus:border-purple-500 focus:outline-none transition-all`}
            >
              <option>الكل</option>
              <option>active</option>
              <option>inactive</option>
              <option>expired</option>
            </select>

            <button 
              onClick={() => {
                setSearchTerm("");
                setFilterType("الكل");
                setFilterStatus("الكل");
              }}
              className="px-6 py-3.5 rounded-xl border border-purple-500 text-purple-400 hover:bg-purple-500/20 transition"
            >
              مسح الكل
            </button>
          </div>

          <div className={`text-sm mb-4 ${colors.textMuted}`}>
            عرض {filteredCodes.length} كود
          </div>

          {/* جدول الأكواد */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={`border-b ${colors.border}`}>
                <tr className={`text-sm ${colors.textMuted}`}>
                  <th className="text-right p-4">#</th>
                  <th className="text-right p-4">الكود</th>
                  <th className="text-right p-4">النوع</th>
                  <th className="text-right p-4">القيمة</th>
                  <th className="text-right p-4">الاستخدام</th>
                  <th className="text-right p-4">الصلاحية</th>
                  <th className="text-right p-4">الحالة</th>
                  <th className="text-right p-4">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filteredCodes.map((code) => (
                  <tr key={code.id} className={`border-b ${colors.border} hover:bg-purple-500/5 transition`}>
                    <td className="p-4 text-sm text-gray-400">{code.id}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className={`font-mono text-sm font-bold ${colors.text}`}>{code.code}</span>
                        <button
                          onClick={() => handleCopyCode(code.code)}
                          className="p-1 rounded hover:bg-purple-500/20 transition text-purple-400"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        code.type === 'course' ? 'bg-blue-500/20 text-blue-400' :
                        code.type === 'lesson' ? 'bg-green-500/20 text-green-400' :
                        code.type === 'discount' ? 'bg-yellow-500/20 text-yellow-400' :
                        code.type === 'wallet' ? 'bg-purple-500/20 text-purple-400' :
                        'bg-orange-500/20 text-orange-400'
                      }`}>
                        {code.typeLabel}
                      </span>
                    </td>
                    <td className={`p-4 text-sm ${colors.text}`}>{code.value}</td>
                    <td className={`p-4 text-sm ${colors.text}`}>
                      <div>
                        <span>{code.usedCount}</span>
                        <span className={`text-xs ${colors.textMuted}`}> / {code.usageLimit}</span>
                      </div>
                    </td>
                    <td className={`p-4 text-sm ${colors.text}`}>{code.expiryDate}</td>
                    <td className="p-4">
                      <span className={`text-xs px-3 py-1 rounded-full ${
                        code.status === 'active' ? 'bg-green-500/20 text-green-400' :
                        code.status === 'inactive' ? 'bg-red-500/20 text-red-400' :
                        'bg-gray-500/20 text-gray-400'
                      }`}>
                        {code.status === 'active' ? '✅ مفعل' :
                         code.status === 'inactive' ? '❌ غير مفعل' :
                         '⏳ منتهي'}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedCode(code);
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

      <Footer isDark={isDark} />
    </div>
  );
}

export default AdminCodes;
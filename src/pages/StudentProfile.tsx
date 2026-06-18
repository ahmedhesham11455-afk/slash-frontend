import { useState } from "react";
import { motion } from "framer-motion";
import { 
  User, Mail, Phone, MapPin, BookOpen, 
  GraduationCap, Edit2, Save, X, Camera, 
  School, Calendar, CreditCard, Award, CheckCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

function StudentProfile() {
  const [isDark, setIsDark] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);
  
  // بيانات الطالب
  const [studentData, setStudentData] = useState({
    name: "أحمد محمد علي",
    email: "ahmed@email.com",
    phone: "0123456789",
    governorate: "القاهرة",
    grade: "الصف الثالث الثانوي",
    section: "علمي علوم",
    school: "مدرسة النصر الثانوية",
    parentPhone: "0112345678",
    birthDate: "2007-05-15",
    nationalId: "12345678901234",
  });

  // إحصائيات الطالب
  const stats = [
    { label: "الكورسات", value: "8", icon: BookOpen },
    { label: "الامتحانات", value: "15", icon: GraduationCap },
    { label: "المدفوعات", value: "12", icon: CreditCard },
    { label: "الشهادات", value: "3", icon: Award },
  ];

  const handleSave = () => {
    setIsEditing(false);
    setShowSaveSuccess(true);
    setTimeout(() => setShowSaveSuccess(false), 3000);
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

      <div className="h-24" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-2xl border ${colors.border} ${colors.glass} p-6 sm:p-8`}
        >
          {/* رسالة نجاح الحفظ */}
          {showSaveSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 flex items-center gap-3"
            >
              <CheckCircle className="w-5 h-5" />
              <span>تم حفظ التغييرات بنجاح! ✅</span>
            </motion.div>
          )}

          {/* العنوان */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="text-right">
              <h1 className={`text-2xl sm:text-3xl font-bold ${colors.text}`}>ملف المستخدم</h1>
              <p className={`text-sm ${colors.textMuted}`}>جميع بياناتك الشخصية في مكان واحد</p>
            </div>
            <button
              onClick={isEditing ? handleSave : () => setIsEditing(true)}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl transition-all ${
                isEditing 
                  ? "bg-green-600 hover:bg-green-700 text-white" 
                  : "bg-purple-600 hover:bg-purple-700 text-white"
              }`}
            >
              {isEditing ? (
                <>
                  <Save className="w-4 h-4" />
                  <span className="text-sm">حفظ التغييرات</span>
                </>
              ) : (
                <>
                  <Edit2 className="w-4 h-4" />
                  <span className="text-sm">تعديل البيانات</span>
                </>
              )}
            </button>
          </div>

          {/* الصورة والاسم */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8 pb-8 border-b border-purple-500/20">
            <div className="relative">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-4xl text-white font-bold">
                {studentData.name.charAt(0)}
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-green-500 border-2 border-black" />
              {isEditing && (
                <button className="absolute -bottom-2 -right-2 p-1.5 rounded-full bg-purple-600 border-2 border-black">
                  <Camera className="w-4 h-4 text-white" />
                </button>
              )}
            </div>
            <div className="text-center sm:text-right">
              <h2 className={`text-xl sm:text-2xl font-bold ${colors.text}`}>{studentData.name}</h2>
              <p className={`text-sm ${colors.textMuted}`}>
                {studentData.section} • {studentData.grade}
              </p>
              <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                <span className={`text-xs px-3 py-1 rounded-full ${isDark ? "bg-green-500/20 text-green-400" : "bg-green-200 text-green-700"}`}>
                  ● نشط
                </span>
                <span className={`text-xs px-3 py-1 rounded-full ${isDark ? "bg-purple-500/20 text-purple-400" : "bg-purple-200 text-purple-700"}`}>
                  عضوية نشطة
                </span>
              </div>
            </div>
          </div>

          {/* الإحصائيات */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className={`p-4 rounded-xl text-center ${colors.glass} border ${colors.border}`}>
                <stat.icon className="w-5 h-5 text-purple-400 mx-auto mb-1" />
                <p className={`text-xl font-bold ${colors.text}`}>{stat.value}</p>
                <p className={`text-xs ${colors.textMuted}`}>{stat.label}</p>
              </div>
            ))}
          </div>

          {/* بيانات الطالب */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className={`p-4 rounded-xl ${colors.glass} border ${colors.border}`}>
              <div className="flex items-center gap-2 mb-1">
                <User className="w-4 h-4 text-purple-400" />
                <p className={`text-xs ${colors.textMuted}`}>الاسم</p>
              </div>
              {isEditing ? (
                <input
                  type="text"
                  value={studentData.name}
                  onChange={(e) => setStudentData({...studentData, name: e.target.value})}
                  className={`w-full p-2 rounded-lg text-right ${isDark ? "bg-gray-800 border border-purple-500/30 text-white" : "bg-gray-200 border border-gray-300 text-gray-900"}`}
                />
              ) : (
                <p className={`text-sm sm:text-base font-medium ${colors.text}`}>{studentData.name}</p>
              )}
            </div>

            <div className={`p-4 rounded-xl ${colors.glass} border ${colors.border}`}>
              <div className="flex items-center gap-2 mb-1">
                <Mail className="w-4 h-4 text-purple-400" />
                <p className={`text-xs ${colors.textMuted}`}>البريد الإلكتروني</p>
              </div>
              {isEditing ? (
                <input
                  type="email"
                  value={studentData.email}
                  onChange={(e) => setStudentData({...studentData, email: e.target.value})}
                  className={`w-full p-2 rounded-lg text-right ${isDark ? "bg-gray-800 border border-purple-500/30 text-white" : "bg-gray-200 border border-gray-300 text-gray-900"}`}
                />
              ) : (
                <p className={`text-sm sm:text-base font-medium ${colors.text}`}>{studentData.email}</p>
              )}
            </div>

            <div className={`p-4 rounded-xl ${colors.glass} border ${colors.border}`}>
              <div className="flex items-center gap-2 mb-1">
                <Phone className="w-4 h-4 text-purple-400" />
                <p className={`text-xs ${colors.textMuted}`}>رقم الهاتف</p>
              </div>
              {isEditing ? (
                <input
                  type="tel"
                  value={studentData.phone}
                  onChange={(e) => setStudentData({...studentData, phone: e.target.value})}
                  className={`w-full p-2 rounded-lg text-right ${isDark ? "bg-gray-800 border border-purple-500/30 text-white" : "bg-gray-200 border border-gray-300 text-gray-900"}`}
                />
              ) : (
                <p className={`text-sm sm:text-base font-medium ${colors.text}`}>{studentData.phone}</p>
              )}
            </div>

            <div className={`p-4 rounded-xl ${colors.glass} border ${colors.border}`}>
              <div className="flex items-center gap-2 mb-1">
                <Phone className="w-4 h-4 text-purple-400" />
                <p className={`text-xs ${colors.textMuted}`}>هاتف ولي الأمر</p>
              </div>
              {isEditing ? (
                <input
                  type="tel"
                  value={studentData.parentPhone}
                  onChange={(e) => setStudentData({...studentData, parentPhone: e.target.value})}
                  className={`w-full p-2 rounded-lg text-right ${isDark ? "bg-gray-800 border border-purple-500/30 text-white" : "bg-gray-200 border border-gray-300 text-gray-900"}`}
                />
              ) : (
                <p className={`text-sm sm:text-base font-medium ${colors.text}`}>{studentData.parentPhone}</p>
              )}
            </div>

            <div className={`p-4 rounded-xl ${colors.glass} border ${colors.border}`}>
              <div className="flex items-center gap-2 mb-1">
                <MapPin className="w-4 h-4 text-purple-400" />
                <p className={`text-xs ${colors.textMuted}`}>المحافظة</p>
              </div>
              {isEditing ? (
                <select
                  value={studentData.governorate}
                  onChange={(e) => setStudentData({...studentData, governorate: e.target.value})}
                  className={`w-full p-2 rounded-lg text-right ${isDark ? "bg-gray-800 border border-purple-500/30 text-white" : "bg-gray-200 border border-gray-300 text-gray-900"}`}
                >
                  <option>القاهرة</option>
                  <option>الإسكندرية</option>
                  <option>الجيزة</option>
                  <option>الشرقية</option>
                  <option>الدقهلية</option>
                  <option>البحيرة</option>
                </select>
              ) : (
                <p className={`text-sm sm:text-base font-medium ${colors.text}`}>{studentData.governorate}</p>
              )}
            </div>

            <div className={`p-4 rounded-xl ${colors.glass} border ${colors.border}`}>
              <div className="flex items-center gap-2 mb-1">
                <School className="w-4 h-4 text-purple-400" />
                <p className={`text-xs ${colors.textMuted}`}>المدرسة</p>
              </div>
              {isEditing ? (
                <input
                  type="text"
                  value={studentData.school}
                  onChange={(e) => setStudentData({...studentData, school: e.target.value})}
                  className={`w-full p-2 rounded-lg text-right ${isDark ? "bg-gray-800 border border-purple-500/30 text-white" : "bg-gray-200 border border-gray-300 text-gray-900"}`}
                />
              ) : (
                <p className={`text-sm sm:text-base font-medium ${colors.text}`}>{studentData.school}</p>
              )}
            </div>

            <div className={`p-4 rounded-xl ${colors.glass} border ${colors.border}`}>
              <div className="flex items-center gap-2 mb-1">
                <GraduationCap className="w-4 h-4 text-purple-400" />
                <p className={`text-xs ${colors.textMuted}`}>الصف الدراسي</p>
              </div>
              {isEditing ? (
                <select
                  value={studentData.grade}
                  onChange={(e) => setStudentData({...studentData, grade: e.target.value})}
                  className={`w-full p-2 rounded-lg text-right ${isDark ? "bg-gray-800 border border-purple-500/30 text-white" : "bg-gray-200 border border-gray-300 text-gray-900"}`}
                >
                  <option>الصف الأول الثانوي</option>
                  <option>الصف الثاني الثانوي</option>
                  <option>الصف الثالث الثانوي</option>
                </select>
              ) : (
                <p className={`text-sm sm:text-base font-medium ${colors.text}`}>{studentData.grade}</p>
              )}
            </div>

            <div className={`p-4 rounded-xl ${colors.glass} border ${colors.border}`}>
              <div className="flex items-center gap-2 mb-1">
                <BookOpen className="w-4 h-4 text-purple-400" />
                <p className={`text-xs ${colors.textMuted}`}>الشعبة</p>
              </div>
              {isEditing ? (
                <select
                  value={studentData.section}
                  onChange={(e) => setStudentData({...studentData, section: e.target.value})}
                  className={`w-full p-2 rounded-lg text-right ${isDark ? "bg-gray-800 border border-purple-500/30 text-white" : "bg-gray-200 border border-gray-300 text-gray-900"}`}
                >
                  <option>علمي علوم</option>
                  <option>علمي رياضة</option>
                  <option>أدبي</option>
                </select>
              ) : (
                <p className={`text-sm sm:text-base font-medium ${colors.text}`}>{studentData.section}</p>
              )}
            </div>

            <div className={`p-4 rounded-xl ${colors.glass} border ${colors.border}`}>
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="w-4 h-4 text-purple-400" />
                <p className={`text-xs ${colors.textMuted}`}>تاريخ الميلاد</p>
              </div>
              {isEditing ? (
                <input
                  type="date"
                  value={studentData.birthDate}
                  onChange={(e) => setStudentData({...studentData, birthDate: e.target.value})}
                  className={`w-full p-2 rounded-lg text-right ${isDark ? "bg-gray-800 border border-purple-500/30 text-white" : "bg-gray-200 border border-gray-300 text-gray-900"}`}
                />
              ) : (
                <p className={`text-sm sm:text-base font-medium ${colors.text}`}>
                  {new Date(studentData.birthDate).toLocaleDateString('ar-EG')}
                </p>
              )}
            </div>

            <div className={`p-4 rounded-xl ${colors.glass} border ${colors.border}`}>
              <div className="flex items-center gap-2 mb-1">
                <CreditCard className="w-4 h-4 text-purple-400" />
                <p className={`text-xs ${colors.textMuted}`}>الرقم القومي</p>
              </div>
              {isEditing ? (
                <input
                  type="text"
                  value={studentData.nationalId}
                  onChange={(e) => setStudentData({...studentData, nationalId: e.target.value})}
                  className={`w-full p-2 rounded-lg text-right ${isDark ? "bg-gray-800 border border-purple-500/30 text-white" : "bg-gray-200 border border-gray-300 text-gray-900"}`}
                />
              ) : (
                <p className={`text-sm sm:text-base font-medium ${colors.text}`}>{studentData.nationalId}</p>
              )}
            </div>
          </div>

          {/* زر الحفظ (يظهر في وضع التعديل) */}
          {isEditing && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={handleSave}
              className="w-full mt-6 py-3 sm:py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-base sm:text-lg hover:scale-105 transition-transform shadow-lg shadow-purple-500/30"
            >
              حفظ التغييرات 🚀
            </motion.button>
          )}
        </motion.div>
      </div>

      <Footer isDark={isDark} />
    </div>
  );
}

export default StudentProfile;
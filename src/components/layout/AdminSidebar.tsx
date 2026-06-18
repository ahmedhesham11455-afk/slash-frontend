import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, BookOpen, FileText, Package, 
  Users, UserPlus, Code, CreditCard, DollarSign,
  LogOut, Menu, X
} from "lucide-react";

interface AdminSidebarProps {
  isDark: boolean;
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
}

function AdminSidebar({ isDark, isOpen, setIsOpen }: AdminSidebarProps) {
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const menuItems = [
    { icon: LayoutDashboard, label: "لوحة التحكم", path: "/dashboard/admin" },
    { icon: BookOpen, label: "المواد", path: "/dashboard/admin/subjects" },
    { icon: FileText, label: "الكورسات", path: "/dashboard/admin/courses" },
    { icon: Package, label: "الباقات", path: "/dashboard/admin/packages" },
    { icon: Users, label: "المدرسين", path: "/dashboard/admin/teachers" },
    { icon: UserPlus, label: "الطلاب", path: "/dashboard/admin/students" },
    { icon: Code, label: "الأكواد", path: "/dashboard/admin/codes" },
    { icon: CreditCard, label: "المدفوعات", path: "/dashboard/admin/payments" },
    { icon: DollarSign, label: "أرباح المدرسين", path: "/dashboard/admin/earnings" },
  ];

  return (
    <>
      {/* زر القائمة للشاشات الصغيرة */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-24 right-4 z-50 md:hidden p-2 rounded-xl bg-purple-600 text-white shadow-lg shadow-purple-500/30"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* الـ Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: isOpen ? (isMobile ? '280px' : '240px') : (isMobile ? '0px' : '72px'),
          opacity: isOpen ? 1 : 0.8,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`fixed right-0 top-16 bottom-0 z-40 overflow-hidden border-l ${isDark ? "bg-black/90 border-purple-500/20" : "bg-gray-800/90 border-purple-400/20"} backdrop-blur-xl transition-all`}
        style={{ direction: 'rtl' }}
      >
        <div className="h-full flex flex-col overflow-y-auto py-4">
          <div className="flex-1 space-y-1 px-3">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link key={item.path} to={item.path} onClick={() => isMobile && setIsOpen(false)}>
                  <div
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 ${
                      isActive
                        ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30"
                        : isDark
                        ? "text-gray-400 hover:bg-purple-500/10 hover:text-white"
                        : "text-gray-500 hover:bg-purple-400/10 hover:text-gray-900"
                    } ${!isOpen && "justify-center"}`}
                  >
                    <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? "text-white" : ""}`} />
                    {isOpen && <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>}
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="px-3 pt-4 border-t border-purple-500/20">
            <div
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 cursor-pointer ${
                isDark ? "text-red-400 hover:bg-red-500/10" : "text-red-500 hover:bg-red-400/10"
              } ${!isOpen && "justify-center"}`}
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span className="text-sm font-medium">تسجيل الخروج</span>}
            </div>
          </div>
        </div>
      </motion.aside>

      <div style={{ marginRight: isOpen ? (isMobile ? '0px' : '240px') : (isMobile ? '0px' : '72px') }} />
    </>
  );
}

export default AdminSidebar;
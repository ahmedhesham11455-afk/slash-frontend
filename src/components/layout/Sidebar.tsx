import { LayoutDashboard, Users, Tag, FileText, CreditCard, LogOut, Menu } from "lucide-react";
import { useState } from "react";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, href: "/" },
    { name: "المدرسين", icon: Users, href: "/teachers" },
    { name: "الطلاب", icon: Users, href: "/students" },
    { name: "الأكواد", icon: Tag, href: "/codes" },
    { name: "المحتوى", icon: FileText, href: "/content" },
    { name: "المدفوعات", icon: CreditCard, href: "/payments" },
  ];

  return (
    <>
      {/* زر القائمة للشاشات الصغيرة */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-gray-900 p-2 rounded-lg border border-purple-500"
      >
        <Menu className="text-purple-500" />
      </button>

      {/* الـ Sidebar */}
      <div className={`
        fixed right-0 top-0 h-full bg-gray-900 border-l border-purple-500/30 shadow-lg shadow-purple-500/20
        transition-all duration-300 z-40
        ${isOpen ? "w-64" : "w-20"}
      `}>
        {/* اللوجو */}
        <div className="p-6 border-b border-purple-500/30 mb-6">
          <h1 className={`text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 ${!isOpen && "text-center"}`}>
            {isOpen ? "SLASH" : "S"}
          </h1>
        </div>

        {/* القائمة */}
        <nav className="px-3">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 px-3 py-3 mb-2 rounded-lg text-gray-300 hover:text-white hover:bg-purple-500/20 hover:border hover:border-purple-500 transition-all duration-200 group"
            >
              <item.icon className="w-5 h-5 text-purple-400 group-hover:text-purple-300" />
              {isOpen && <span>{item.name}</span>}
            </a>
          ))}
        </nav>

        {/* زر الخروج */}
        <div className="absolute bottom-8 w-full px-3">
          <button className="flex items-center gap-3 px-3 py-3 w-full rounded-lg text-gray-300 hover:text-red-400 hover:bg-red-500/20 transition-all duration-200">
            <LogOut className="w-5 h-5" />
            {isOpen && <span>خروج</span>}
          </button>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
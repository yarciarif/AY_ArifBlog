import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import {
  FiGrid,
  FiLayers,
  FiBriefcase,
  FiUser,
  FiMail,
  FiLogOut,
  FiMenu,
  FiX,
} from "react-icons/fi";

const Sidebar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false); // Mobil menü kontrolü

  const handleLogout = () => {
    Cookies.remove("token");
    navigate("/admin-login");
  };

  const menuItems = [
    { name: "Dashboard", path: "/admin/dashboard", icon: <FiGrid /> },
    { name: "Projeler", path: "/admin/projects", icon: <FiLayers /> },
    { name: "Deneyimler", path: "/admin/experiences", icon: <FiBriefcase /> },
    { name: "Hakkımda", path: "/admin/about", icon: <FiUser /> },
    { name: "İletişim", path: "/admin/contact", icon: <FiMail /> },
  ];

  const navLinkClass = ({ isActive }) =>
    `p-3.5 rounded-xl transition-all duration-300 flex items-center gap-3 font-medium ${
      isActive
        ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
        : "text-gray-400 hover:bg-gray-800 hover:text-white"
    }`;

  return (
    <>
      {/* Mobil Header - Sadece küçük ekranlarda görünür */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-gray-900 text-white p-4 flex justify-between items-center z-50 border-b border-gray-800">
        <h1 className="text-xl font-black tracking-tight">
          ARİF<span className="text-blue-500">.LOG</span>
        </h1>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-2xl p-2 hover:bg-gray-800 rounded-lg"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Sidebar - Overlay (Mobilde dışarı tıklandığında kapanması için) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[55] lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Ana Gövde */}
      <aside
        className={`
        fixed lg:sticky top-0 left-0 z-[60]
        w-72 lg:w-64 h-screen bg-gray-900 text-white p-6 
        flex flex-col shadow-2xl transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
      >
        <div className="mb-10 px-2 hidden lg:block">
          <h1 className="text-2xl font-black tracking-tight uppercase">
            ARİF<span className="text-blue-500">BLOG</span>
          </h1>
        </div>

        <nav className="flex flex-col space-y-1.5 flex-1 mt-14 lg:mt-0">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={navLinkClass}
              onClick={() => setIsOpen(false)} // Mobilde linke tıklayınca kapansın
            >
              <span className="text-lg">{item.icon}</span>
              {item.name}
            </NavLink>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto group flex items-center justify-center gap-2 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white p-3.5 rounded-xl transition-all font-semibold"
        >
          <FiLogOut />
          <span>Güvenli Çıkış</span>
        </button>
      </aside>
    </>
  );
};

export default Sidebar;

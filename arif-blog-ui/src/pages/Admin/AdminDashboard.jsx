import Sidebar from "../../components/Admin/Sidebar";
import { Outlet } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div className="flex min-h-screen w-full bg-gray-50">
      <Sidebar />
      {/* lg:p-8: Masaüstünde geniş pading
         p-4 pt-20: Mobilde dar padding ve yukarıdaki sabit header için boşluk
      */}
      <main className="flex-1 overflow-y-auto p-4 pt-20 lg:p-8 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;

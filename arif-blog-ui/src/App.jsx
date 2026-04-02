import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Layout/Navbar";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";
import ExperiencePage from "./pages/ExperiencePage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import LoginPage from "./pages/Admin/LoginPage";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import ProjectManager from "./pages/Admin/ProjectManager";
import ExperienceManager from "./pages/Admin/ExperienceManager";
import ContactManager from "./pages/Admin/ContactManager";
import AboutManager from "./pages/Admin/AboutManager";
import ProtectedRoute from "./components/Admin/ProtectedRoute";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <div className="min-h-screen bg-(--bg) transition-colors duration-300">
      <Toaster position="top-right" reverseOrder={false} />
      <Routes>
        {/* --- 1. ADMIN LOGIN --- */}
        <Route path="/admin-login" element={<LoginPage />} />

        {/* --- 2. ADMIN PANEL (TAM EKRAN YAYILAN) --- */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        >
          {/* Admin alt sayfaları AdminDashboard içindeki Outlet'e dolar */}
          <Route
            path="dashboard"
            element={<div className="p-8">Genel Özet</div>}
          />
          <Route path="projects" element={<ProjectManager />} />
          <Route path="experiences" element={<ExperienceManager />} />
          <Route path="contact" element={<ContactManager />} />
          <Route path="about" element={<AboutManager />} />
        </Route>

        {/* --- 3. PUBLIC PAGES (RESPONSİVE ORTALANAN) --- */}
        <Route
          path="*"
          element={
            <div className="flex flex-col min-h-screen w-full">
              <Navbar />
              {/* max-w-screen-xl: Geniş ekranlarda 1280px sınır koyar.
                  mx-auto: Ortalar.
                  w-full: Küçük ekranlarda tam genişlik alır.
                  border-x: Senin istediğin o yan çizgileri responsive ekler.
              */}
              <main className="flex-1 w-full max-w-screen-xl mx-auto border-x border-(--border)/50 px-4 sm:px-8 md:px-12 pt-28 md:pt-36 pb-20">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/experience" element={<ExperiencePage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="*" element={<Navigate to="/" />} />
                </Routes>
              </main>
            </div>
          }
        />
      </Routes>
    </div>
  );
}

export default App;

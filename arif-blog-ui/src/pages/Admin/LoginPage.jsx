import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import api from "../../api/axiosInstance";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/admin/auth/login", {
        username,
        password,
      });
      // Token'ı 1 günlüğüne cookie'ye atıyoruz
      Cookies.set("token", response.data.token, { expires: 1, secure: true });
      navigate("/admin/dashboard");
    } catch {
      setError("Kullanıcı adı veya şifre hatalı!");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
      <form
        onSubmit={handleLogin}
        className="p-8 bg-gray-800 rounded-lg shadow-xl w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Admin Paneli</h2>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Kullanıcı Adı"
            className="w-full p-2 bg-gray-700 rounded outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="mb-6">
          <input
            type="password"
            placeholder="Şifre"
            className="w-full p-2 bg-gray-700 rounded outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 p-2 rounded font-bold transition"
        >
          Giriş Yap
        </button>
      </form>
    </div>
  );
};

export default LoginPage;

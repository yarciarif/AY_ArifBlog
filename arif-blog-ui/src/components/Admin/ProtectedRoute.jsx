import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";

const ProtectedRoute = ({ children }) => {
  const token = Cookies.get("token");

  if (!token) {
    // Token yoksa admin login sayfasına yönlendir
    return <Navigate to="/admin-login" replace />;
  }

  return children;
};

export default ProtectedRoute;

import { Navigate } from "react-router-dom";
import { TOKEN_KEY, ROLE_KEY } from "../services/api";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem(TOKEN_KEY);
  const role = localStorage.getItem(ROLE_KEY);

  return token && role === "admin" ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
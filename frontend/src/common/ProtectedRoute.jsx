import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("adminToken");

  if (!token) {
    // If no token, kick them back to login
    return <Navigate to='/login' />;
  }

  return children;
};

export default ProtectedRoute;

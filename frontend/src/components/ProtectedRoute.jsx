import { Navigate } from "react-router-dom";


const ProtectedRoute = ({ children }) => {
  const username = sessionStorage.getItem("name");
  const userRole = sessionStorage.getItem("role");

  if (!username || !userRole) {
    return <Navigate to="/auth-page" />;
  }

  return children;
};

export default ProtectedRoute;
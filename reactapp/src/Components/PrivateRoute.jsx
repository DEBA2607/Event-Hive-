import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children, allowedRole }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // ✅ Not logged in
  if (!token || !role) {
    return <Navigate to="/" replace />;
  }

  // ✅ Normalize role for comparison
  const userRole = role.trim().toLowerCase();
  const neededRole = allowedRole ? allowedRole.trim().toLowerCase() : null;

  // ✅ Role mismatch
  if (neededRole && userRole !== neededRole) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PrivateRoute;
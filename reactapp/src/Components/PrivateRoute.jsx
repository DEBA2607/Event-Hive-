import { Navigate, useLocation } from "react-router-dom";
import { homeFor, sessionRole } from "../session";

export default function PrivateRoute({ children, allowedRole }) {
  const location = useLocation();
  const role = sessionRole();
  if (!role) {
    return <Navigate to="/login" replace state={{ from: location.pathname, allowedRole }} />;
  }
  return role === allowedRole ? children : <Navigate to={homeFor(role)} replace />;
}

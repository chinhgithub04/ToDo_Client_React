import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const PublicOnlyRoute = () => {
  const { auth } = useAuth();

  return auth ? <Navigate to="/" replace /> : <Outlet />;
};

export default PublicOnlyRoute;

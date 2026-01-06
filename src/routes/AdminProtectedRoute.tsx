import { Navigate } from "react-router-dom";

const AdminProtectedRoute = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const secret = localStorage.getItem("adminSecret");

  if (!secret) {
    return <Navigate to="/admin-login" replace />;
  }

  return <>{children}</>;
};

export default AdminProtectedRoute;

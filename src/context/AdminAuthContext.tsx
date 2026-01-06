import { createContext, useContext, useEffect, useState } from "react";

interface AdminAuthContextType {
  isAdminAuthenticated: boolean;
  login: (secret: string) => void;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(
  undefined
);

export const AdminAuthProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (token) setIsAdminAuthenticated(true);
  }, []);

  const login = (secret: string) => {
    localStorage.setItem("adminToken", secret);
    setIsAdminAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    setIsAdminAuthenticated(false);
  };

  return (
    <AdminAuthContext.Provider
      value={{ isAdminAuthenticated, login, logout }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const ctx = useContext(AdminAuthContext);
  if (!ctx)
    throw new Error("useAdminAuth must be used inside AdminAuthProvider");
  return ctx;
};

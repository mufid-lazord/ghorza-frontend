import { createContext, useContext, useState, useEffect } from "react";

const AdminContext = createContext();

export function AdminProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    const saved = localStorage.getItem("ghorza_admin");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (admin) {
      localStorage.setItem("ghorza_admin", JSON.stringify(admin));
    } else {
      localStorage.removeItem("ghorza_admin");
    }
  }, [admin]);

  const adminLogin = (adminData) => setAdmin(adminData);
  const adminLogout = () => setAdmin(null);

  return (
    <AdminContext.Provider value={{ admin, adminLogin, adminLogout }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  return useContext(AdminContext);
}
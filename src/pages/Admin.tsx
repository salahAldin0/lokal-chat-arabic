import { useState } from "react";
import { AdminLogin } from "@/components/Admin/AdminLogin";
import { AdminDashboard } from "@/components/Admin/AdminDashboard";

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {isAuthenticated ? (
        <AdminDashboard onLogout={() => setIsAuthenticated(false)} />
      ) : (
        <AdminLogin onLogin={() => setIsAuthenticated(true)} />
      )}
    </div>
  );
};

export default Admin;
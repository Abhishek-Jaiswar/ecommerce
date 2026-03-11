import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import { useAuth } from "./hooks/use-auth";
import { api } from "./lib/axios";

const App = () => {
  const { setUser, setIsLoading, isLoading } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const { data } = await api.get("/users/me");
        if (data.success) {
          setUser(data.data);
        } else {
          setUser(null);
        }
      } catch (error) {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    verifyUser();
  }, [setUser, setIsLoading]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
      </div>
    );
  }

  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <section>
      {!isAdminRoute && <Navbar />}
      <main className={!isAdminRoute ? "max-w-7xl mx-auto p-4" : ""}>
        <Outlet />
      </main>
    </section>
  );
};

export default App;


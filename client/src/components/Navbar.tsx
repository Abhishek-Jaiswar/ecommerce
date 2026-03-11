import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/use-auth";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  console.log(user);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Cart", path: "/cart" },
    { name: "Profile", path: "/profile" },
  ];

  return (
    <nav className="w-full border-b border-neutral-200 px-2 md:py-2">
      <div className="flex items-center justify-between max-w-7xl mx-auto border-neutral-100">
        <h1 className="text-lg font-bold text-neutral-600">Ecomm.</h1>

        <div>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-neutral-700 hover:text-neutral-900 transition-colors duration-150 mx-2 text-sm"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              {user?.role === "admin" && (
                <Link to={"/admin"}>
                  <button
                    className="px-3 py-1.5 border border-amber-500 text-amber-700
               rounded-md text-sm cursor-pointer hover:bg-amber-50 transition-all duration-150 font-medium"
                  >
                    Admin Dashboard
                  </button>
                </Link>
              )}
              <button
                onClick={() => logout()}
                className="px-3 py-1.5 bg-neutral-800 text-white hover:bg-neutral-700 transition-all duration-150 rounded-md text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to={"/login"}>
                <button
                  className="px-3 py-1.5 border border-neutral-500 text-neutral-700
               rounded-md text-sm cursor-pointer hover:bg-neutral-100 transition-all duration-150"
                >
                  Login
                </button>
              </Link>
              <Link to={"/signup"}>
                <button className="px-3 py-1.5 bg-neutral-800 text-white hover:bg-neutral-700 transition-all duration-150 rounded-md text-sm">
                  Signup
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

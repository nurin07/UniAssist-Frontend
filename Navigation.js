import React from "react";
import "./Navigation.css";

const Navigation = ({ currentPage, setCurrentPage, user, setUser }) => {
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <button
            onClick={() => setCurrentPage("home")}
            className="text-2xl font-bold text-red-800 hover:text-red-900 transition-colors"
          >
            UniAssist
          </button>
          <div className="flex items-center gap-8">
            <ul className="flex gap-8 items-center">
              <li>
                <button
                  onClick={() => setCurrentPage("home")}
                  className={`hover:text-red-800 transition-colors ${
                    currentPage === "home"
                      ? "text-red-800 font-medium"
                      : "text-gray-700"
                  }`}
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage("form")}
                  className={`hover:text-red-800 transition-colors ${
                    currentPage === "form"
                      ? "text-red-800 font-medium"
                      : "text-gray-700"
                  }`}
                >
                  Get Started
                </button>
              </li>
            </ul>
            <div className="flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="text-gray-700">Welcome, {user.name}</span>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 text-gray-700 hover:text-red-800 font-medium transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => setCurrentPage("login")}
                    className="px-4 py-2 text-gray-700 hover:text-red-800 font-medium transition-colors"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => setCurrentPage("signup")}
                    className="px-4 py-2 bg-red-800 text-white rounded-lg hover:bg-red-900 font-medium transition-all hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

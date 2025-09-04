import React, { useState } from "react";
import apiService from "../../services/apiService.js";

const LoginPage = ({ setCurrentPage, setUser }) => {
  const [formData, setFormData] = useState({
    phone: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await apiService.login(formData);

      if (response.success) {
        const userData = response.data.user;
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", response.data.token);
        setCurrentPage("home");
        alert("Login successful!");
      } else {
        alert(response.message || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-yellow-50 flex items-center justify-center">
      <div className="max-w-md w-full mx-4">
        <div className="bg-white rounded-2xl p-10 shadow-xl border border-gray-200">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2 text-gray-900">
              Welcome Back
            </h2>
            <p className="text-gray-600">Sign in to your UniAssist account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block mb-3 font-semibold text-gray-800">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="10-digit phone number"
                pattern="[0-9]{10}"
                required
                className="w-full p-4 border-2 border-gray-200 rounded-xl transition-all focus:border-red-800 focus:shadow-lg focus:outline-none"
              />
            </div>

            <div>
              <label className="block mb-3 font-semibold text-gray-800">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                className="w-full p-4 border-2 border-gray-200 rounded-xl transition-all focus:border-red-800 focus:shadow-lg focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-800 text-white py-4 rounded-xl font-semibold hover:bg-red-900 transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <div className="text-center mt-6 text-gray-600">
            <p>
              Don't have an account?
              <button
                onClick={() => setCurrentPage("signup")}
                className="text-red-800 font-medium hover:text-red-900 ml-1"
              >
                Sign up here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

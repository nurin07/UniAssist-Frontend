import React, { useState } from "react";
import apiService from "../../services/apiService.js";

const SignupPage = ({ setCurrentPage, setUser }) => {
  const [formData, setFormData] = useState({
    f_name: "",
    m_name: "",
    l_name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: "",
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

    if (
      !formData.f_name ||
      !formData.l_name ||
      !formData.email ||
      !formData.phone ||
      !formData.address ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      alert("Please fill in all required fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (formData.password.length < 8) {
      alert("Password must be at least 8 characters long");
      return;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      alert("Phone number must be exactly 10 digits");
      return;
    }

    setLoading(true);

    try {
      const registerData = {
        f_name: formData.f_name,
        m_name: formData.m_name,
        l_name: formData.l_name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        password: formData.password,
      };

      const response = await apiService.register(registerData);

      if (response.success) {
        alert("Account created successfully! Please log in.");
        setCurrentPage("login");
      } else {
        alert(response.message || "Registration failed");
      }
    } catch (error) {
      console.error("Registration error:", error);
      alert("Registration failed. Please try again.");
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
              Join UniAssist
            </h2>
            <p className="text-gray-600">Create your account to get started</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block mb-2 font-semibold text-gray-800">
                  First Name *
                </label>
                <input
                  type="text"
                  name="f_name"
                  value={formData.f_name}
                  onChange={handleInputChange}
                  required
                  className="w-full p-3 border-2 border-gray-200 rounded-xl transition-all focus:border-red-800 focus:shadow-lg focus:outline-none"
                />
              </div>
            <div>
              <label className="block mb-2 font-semibold text-gray-800">
                Middle Name
              </label>
              <input
                type="text"
                name="m_name"
                value={formData.m_name}
                onChange={handleInputChange}
                className="w-full p-3 border-2 border-gray-200 rounded-xl transition-all focus:border-red-800 focus:shadow-lg focus:outline-none"
              />
            </div>
              <div>
                <label className="block mb-2 font-semibold text-gray-800">
                  Last Name *
                </label>
                <input
                  type="text"
                  name="l_name"
                  value={formData.l_name}
                  onChange={handleInputChange}
                  required
                  className="w-full p-3 border-2 border-gray-200 rounded-xl transition-all focus:border-red-800 focus:shadow-lg focus:outline-none"
                />
              </div>
            </div>


            <div>
              <label className="block mb-2 font-semibold text-gray-800">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full p-3 border-2 border-gray-200 rounded-xl transition-all focus:border-red-800 focus:shadow-lg focus:outline-none"
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold text-gray-800">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="10-digit phone number"
                pattern="[0-9]{10}"
                required
                className="w-full p-3 border-2 border-gray-200 rounded-xl transition-all focus:border-red-800 focus:shadow-lg focus:outline-none"
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold text-gray-800">
                Address *
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
                className="w-full p-3 border-2 border-gray-200 rounded-xl transition-all focus:border-red-800 focus:shadow-lg focus:outline-none"
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold text-gray-800">
                Password *
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                minLength="8"
                className="w-full p-3 border-2 border-gray-200 rounded-xl transition-all focus:border-red-800 focus:shadow-lg focus:outline-none"
              />
              <p className="text-sm text-gray-500 mt-1">
                Must include uppercase, lowercase, number, and special character
              </p>
            </div>

            <div>
              <label className="block mb-2 font-semibold text-gray-800">
                Confirm Password *
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                required
                minLength="8"
                className="w-full p-3 border-2 border-gray-200 rounded-xl transition-all focus:border-red-800 focus:shadow-lg focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-800 text-white py-4 rounded-xl font-semibold hover:bg-red-900 transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <div className="text-center mt-6 text-gray-600">
            <p>
              Already have an account?
              <button
                onClick={() => setCurrentPage("login")}
                className="text-red-800 font-medium hover:text-red-900 ml-1"
              >
                Sign in here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;

const API_BASE_URL = "http://localhost:4000";

const apiService = {
  // User Registration
  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/user/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    return response.json();
  },

  // User Login
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/user/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    return response.json();
  },

  // Get Recommendations
  getRecommendations: async (params) => {
    const queryParams = new URLSearchParams(params).toString();
    const response = await fetch(`${API_BASE_URL}/recommendations?${queryParams}`);
    return response.json();
  },

  // Get Countries
  getCountries: async () => {
    const response = await fetch(`${API_BASE_URL}/utils/getCountries`);
    return response.json();
  },

  // Add Rating
  addRating: async (ratingData) => {
    const response = await fetch(`${API_BASE_URL}/ratings/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ratingData),
    });
    return response.json();
  },
};

export default apiService
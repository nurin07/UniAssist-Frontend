import React, { useState, useEffect } from "react";
import apiService from "../../services/apiService.js";

const FormPage = ({ setCurrentPage, setRecommendations }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    gradeLevel: "",
    gpa: "",
    institution: "",
    englishTest: "",
    ielts_score: "",
    preferredCourse: "",
    preferredCountry: "",
    budget: "",
  });

  const totalSteps = 3;

  useEffect(() => {
    const loadCountries = async () => {
      try {
        const response = await apiService.getCountries();
        if (response.countries) {
          setCountries(response.countries);
        }
      } catch (error) {
        console.error("Failed to load countries:", error);
      }
    };
    loadCountries();
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateCurrentStep = () => {
    const requiredFields = {
      1: ["gradeLevel", "gpa"],
      2: ["englishTest"],
      3: ["preferredCourse", "preferredCountry", "budget"],
    };

    const currentRequired = requiredFields[currentStep] || [];

    for (let field of currentRequired) {
      if (!formData[field]?.trim()) {
        alert("Please fill in all required fields before proceeding.");
        return false;
      }
    }
    return true;
  };

  const nextStep = () => {
    if (!validateCurrentStep()) return;
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const previousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateCurrentStep()) return;

    setLoading(true);

    try {
      const apiParams = {
        budget: parseFloat(formData.budget),
        country: formData.preferredCountry,
        ielts_score: parseFloat(formData.ielts_score),
        major: formData.preferredCourse,
        k: 10,
      };

      const response = await apiService.getRecommendations(apiParams);

      const recs = Array.isArray(response)
        ? response
        : Array.isArray(response.recommendations)
        ? response.recommendations
        : [];

      if (recs.length > 0) {
        const transformedRecommendations = recs.map((item, index) => ({
          name: item.programName || item.name || `University ${index + 1}`,
          university: item.university?.name || "Unknown",
          country: item.location?.country || item.country || "Unknown",
          city: item.location?.city || "",
          course: item.field || item.programName || "",
          tuition: item.tuition?.amount
            ? `${item.tuition.amount} ${item.tuition.currency}/${item.tuition.unit}`
            : item.fees
            ? `$${item.fees}/year`
            : "Contact University",
          duration: item.duration?.amount
            ? `${item.duration.amount} ${item.duration.period}`
            : "",
          requirements: item.requirements?.english
            ? `TOEFL ${item.requirements.english.toeflInternet || ""}`
            : item.min_ielts
            ? `IELTS ${item.min_ielts}`
            : "",
          matchScore: Math.round(
            (item._recommendation_score || item.similarity_score || 0) * 100
          ),
          summary: item.summary || "",
          specialty: item.specialty || "",
          programPageURL: item.programPageURL || "",
        }));

        setRecommendations(transformedRecommendations);
        setCurrentPage("results");
      } else {
        alert("No recommendations found. Please try adjusting your criteria.");
      }
    } catch (error) {
      console.error("Failed to get recommendations:", error);
      alert("Failed to get recommendations. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-16 min-h-screen bg-yellow-50">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="text-center py-12 px-12 bg-gradient-to-br from-gray-50 to-white border-b border-gray-100">
            <h2 className="text-4xl font-bold mb-3 text-gray-900">
              Tell Us About Yourself
            </h2>
            <p className="text-xl text-gray-600">
              Help us find the perfect universities for you
            </p>
          </div>

          <div className="px-12 py-8 bg-white border-b border-gray-100">
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-4">
              <div
                className="h-full bg-gradient-to-r from-red-800 to-red-600 transition-all duration-500 rounded-full"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              ></div>
            </div>
            <div className="text-center text-gray-600 font-medium">
              Step {currentStep} of {totalSteps}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-12">
            {currentStep === 1 && (
              <div className="space-y-10">
                <div>
                  <label className="block mb-3 font-semibold text-gray-800 text-lg">
                    Current Grade Level *
                  </label>
                  <select
                    name="gradeLevel"
                    value={formData.gradeLevel}
                    onChange={handleInputChange}
                    required
                    className="w-full p-4 border-2 border-gray-200 rounded-xl text-lg transition-all focus:border-red-800 focus:shadow-lg focus:-translate-y-0.5 focus:outline-none bg-white"
                  >
                    <option value="">Select Grade Level</option>
                    <option value="grade12">
                      Grade 12 (SEE/SLC Completed)
                    </option>
                    <option value="bachelors">Bachelor's Degree</option>
                    <option value="masters">Master's Degree</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-3 font-semibold text-gray-800 text-lg">
                    GPA *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="4"
                    name="gpa"
                    value={formData.gpa}
                    onChange={handleInputChange}
                    placeholder="e.g., 3.8"
                    required
                    className="w-full p-4 border-2 border-gray-200 rounded-xl text-lg transition-all focus:border-red-800 focus:shadow-lg focus:-translate-y-0.5 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block mb-3 font-semibold text-gray-800 text-lg">
                    Current/Previous Institution
                  </label>
                  <input
                    type="text"
                    name="institution"
                    value={formData.institution}
                    onChange={handleInputChange}
                    placeholder="Your school/college name"
                    className="w-full p-4 border-2 border-gray-200 rounded-xl text-lg transition-all focus:border-red-800 focus:shadow-lg focus:-translate-y-0.5 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-10">
                <div>
                  <label className="block mb-3 font-semibold text-gray-800 text-lg">
                    English Proficiency Test *
                  </label>
                  <select
                    name="englishTest"
                    value={formData.englishTest}
                    onChange={handleInputChange}
                    required
                    className="w-full p-4 border-2 border-gray-200 rounded-xl text-lg transition-all focus:border-red-800 focus:shadow-lg focus:-translate-y-0.5 focus:outline-none bg-white"
                  >
                    <option value="">Select Test</option>
                    <option value="ielts">IELTS</option>
                    <option value="toefl">TOEFL</option>
                    <option value="pte">PTE</option>
                    <option value="none">Not taken yet</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-3 font-semibold text-gray-800 text-lg">
                    IELTS Score (if taken)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    max="9"
                    name="ielts_score"
                    value={formData.ielts_score}
                    onChange={handleInputChange}
                    placeholder="e.g., 7.0"
                    className="w-full p-4 border-2 border-gray-200 rounded-xl text-lg transition-all focus:border-red-800 focus:shadow-lg focus:-translate-y-0.5 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-10">
                <div>
                  <label className="block mb-3 font-semibold text-gray-800 text-lg">
                    Preferred Course/Field *
                  </label>
                  <select
                    name="preferredCourse"
                    value={formData.preferredCourse}
                    onChange={handleInputChange}
                    required
                    className="w-full p-4 border-2 border-gray-200 rounded-xl text-lg transition-all focus:border-red-800 focus:shadow-lg focus:-translate-y-0.5 focus:outline-none bg-white"
                  >
                    <option value="">Select Course</option>
                    <option value="computer_science">Computer Science</option>
                    <option value="engineering">Engineering</option>
                    <option value="business">Business Administration</option>
                    <option value="medicine">Medicine</option>
                    <option value="psychology">Psychology</option>
                    <option value="data_science">Data Science</option>
                    <option value="liberal_arts">Liberal Arts</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-3 font-semibold text-gray-800 text-lg">
                    Preferred Country/Region *
                  </label>
                  <select
                    name="preferredCountry"
                    value={formData.preferredCountry}
                    onChange={handleInputChange}
                    required
                    className="w-full p-4 border-2 border-gray-200 rounded-xl text-lg transition-all focus:border-red-800 focus:shadow-lg focus:-translate-y-0.5 focus:outline-none bg-white"
                  >
                    <option value="">Select Country</option>
                    {countries.map((country) => (
                      <option key={country} value={country.toLowerCase()}>
                        {country}
                      </option>
                    ))}
                    <option value="any">No preference</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-3 font-semibold text-gray-800 text-lg">
                    Annual Budget (USD) *
                  </label>
                  <input
                    type="number"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    placeholder="e.g., 40000"
                    required
                    className="w-full p-4 border-2 border-gray-200 rounded-xl text-lg transition-all focus:border-red-800 focus:shadow-lg focus:-translate-y-0.5 focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-100">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={previousStep}
                  disabled={loading}
                  className="px-8 py-4 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 hover:-translate-y-0.5 transition-all border-2 border-gray-200 disabled:opacity-50"
                >
                  Previous
                </button>
              ) : (
                <div></div>
              )}

              {currentStep < totalSteps ? (
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={loading}
                  className="px-8 py-4 bg-gradient-to-r from-red-800 to-red-600 text-white rounded-xl font-semibold hover:from-red-900 hover:to-red-700 hover:-translate-y-0.5 hover:shadow-xl transition-all disabled:opacity-50"
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="px-8 py-4 bg-gradient-to-r from-red-800 to-red-600 text-white rounded-xl font-semibold hover:from-red-900 hover:to-red-700 hover:-translate-y-0.5 hover:shadow-xl transition-all disabled:opacity-50"
                >
                  {loading
                    ? "Getting Recommendations..."
                    : "Get Recommendations"}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FormPage;

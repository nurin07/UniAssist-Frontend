import React, { useState } from "react";
import apiService from "../../services/apiService.js";

const ResultsPage = ({ recommendations, setCurrentPage, user }) => {
  const [view, setView] = useState("grid");
  const [rating, setRating] = useState({});
  const [loading, setLoading] = useState(false);

  const handleRate = async (index, value) => {
    if (!user) {
      alert("Please log in to rate recommendations.");
      return;
    }
    setLoading(true);
    try {
      await apiService.addRating({
        userId: user.id,
        recommendationIndex: index,
        rating: value,
      });
      setRating({ ...rating, [index]: value });
      alert("Thank you for your feedback!");
    } catch (error) {
      console.error("Failed to submit rating:", error);
      alert("Failed to submit rating. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!recommendations || recommendations.length === 0) {
    return (
      <div className="pt-32 min-h-screen bg-yellow-50 flex flex-col items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-12 text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">
            No Recommendations Found
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Try adjusting your criteria or start again.
          </p>
          <button
            onClick={() => setCurrentPage("form")}
            className="px-8 py-4 bg-gradient-to-r from-red-800 to-red-600 text-white rounded-xl font-semibold hover:from-red-900 hover:to-red-700 hover:-translate-y-0.5 hover:shadow-xl transition-all"
          >
            Back to Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-16 min-h-screen bg-yellow-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-4xl font-bold text-gray-900">
            Your University Matches
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => setView("grid")}
              className={`px-4 py-2 rounded-lg font-semibold ${
                view === "grid"
                  ? "bg-red-800 text-white"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setView("list")}
              className={`px-4 py-2 rounded-lg font-semibold ${
                view === "list"
                  ? "bg-red-800 text-white"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              List
            </button>
          </div>
        </div>

        {view === "grid" ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recommendations.map((uni, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <div className="text-xl font-bold mb-2 text-gray-900">
                        {uni.name}
                      </div>
                      <div className="text-gray-500 font-medium">
                        {uni.university}
                      </div>
                      <div className="text-gray-500 text-sm">
                        {uni.city && `${uni.city}, `}
                        {uni.country}
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-red-800 to-red-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                      {uni.matchScore}% Match
                    </div>
                  </div>

                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-3 text-gray-600">
                      <span className="text-lg">📚</span>
                      <span>{uni.course}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-600">
                      <span className="text-lg">💰</span>
                      <span>{uni.tuition}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-600">
                      <span className="text-lg">⏳</span>
                      <span>{uni.duration}</span>
                    </div>
                    {/* <div className="flex items-center gap-3 text-gray-600">
                      <span className="text-lg">📋</span>
                      <span>{uni.requirements}</span>
                    </div> */}
                    {uni.summary && (
                      <div className="text-gray-600 text-sm">{uni.summary}</div>
                    )}
                  </div>
                </div>
                <div>
                  {uni.programPageURL && (
                    <a
                      href={uni.programPageURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 border border-gray-300 py-4 rounded-xl font-semibold hover:from-red-800 hover:to-red-600 hover:text-white hover:border-red-800 hover:-translate-y-1 hover:shadow-lg transition-all mt-2"
                    >
                      Program Details
                    </a>
                  )}
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-gray-700 font-medium">Rate:</span>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        disabled={loading}
                        onClick={() => handleRate(idx, star)}
                        className={`text-xl ${
                          rating[idx] >= star ? "text-red-800" : "text-gray-300"
                        }`}
                        aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            {recommendations.map((uni, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 flex flex-col md:flex-row justify-between items-start"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-2xl font-bold text-gray-900">
                      {uni.name}
                    </div>
                    <div className="bg-gradient-to-r from-red-800 to-red-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                      {uni.matchScore}% Match
                    </div>
                  </div>
                  <div className="text-gray-500 font-medium mb-2">
                    {uni.university}
                  </div>
                  <div className="text-gray-500 text-sm mb-2">
                    {uni.city && `${uni.city}, `}
                    {uni.country}
                  </div>
                  <div className="flex flex-wrap gap-4 text-gray-600 mb-2">
                    <span>📚 {uni.course}</span>
                    <span>💰 {uni.tuition}</span>
                    <span>⏳ {uni.duration}</span>
                    <span>📋 {uni.requirements}</span>
                  </div>
                  {uni.summary && (
                    <div className="text-gray-600 text-sm mb-2">
                      {uni.summary}
                    </div>
                  )}
                  {uni.programPageURL && (
                    <a
                      href={uni.programPageURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 border border-gray-300 py-2 px-6 rounded-xl font-semibold hover:from-red-800 hover:to-red-600 hover:text-white hover:border-red-800 hover:-translate-y-1 hover:shadow-lg transition-all mt-2"
                    >
                      Program Details
                    </a>
                  )}
                </div>
                <div className="mt-4 md:mt-0 md:ml-8 flex items-center gap-2">
                  <span className="text-gray-700 font-medium">Rate:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      disabled={loading}
                      onClick={() => handleRate(idx, star)}
                      className={`text-xl ${
                        rating[idx] >= star ? "text-red-800" : "text-gray-300"
                      }`}
                      aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsPage;

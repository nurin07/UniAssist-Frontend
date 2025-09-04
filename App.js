import React, { useState, useEffect } from "react";
import { AppContext } from "./components/context/AppContex";
import Navigation from "./components/Navigation/Navigation";
import HomePage from "./components/HomePage/HomePage";
import FormPage from "./components/FormPage/FormPage";
import ResultsPage from "./components/ResultsPage/ResultsPage";
import LoginPage from "./components/LoginPage.js/LoginPage";
import SignupPage from "./components/SignupPage/SignupPage";

const App = () => {
  const [currentPage, setCurrentPage] = useState("home");
  const [user, setUser] = useState(null);
  const [recommendations, setRecommendations] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error("Failed to parse saved user data:", error);
        localStorage.removeItem("user");
      }
    }
  }, []);

  const contextValue = {
    currentPage,
    setCurrentPage,
    user,
    setUser,
    recommendations,
    setRecommendations,
  };

  return (
    <AppContext.Provider value={contextValue}>
      <div className="min-h-screen">
        <Navigation
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          user={user}
          setUser={setUser}
        />
        {currentPage === "home" && <HomePage setCurrentPage={setCurrentPage} />}
        {currentPage === "form" && (
          <FormPage
            setCurrentPage={setCurrentPage}
            setRecommendations={setRecommendations}
          />
        )}
        {currentPage === "results" && (
          <ResultsPage
            recommendations={recommendations}
            setCurrentPage={setCurrentPage}
            user={user}
          />
        )}
        {currentPage === "login" && (
          <LoginPage setCurrentPage={setCurrentPage} setUser={setUser} />
        )}
        {currentPage === "signup" && (
          <SignupPage setCurrentPage={setCurrentPage} setUser={setUser} />
        )}
      </div>
    </AppContext.Provider>
  );
};

export default App;

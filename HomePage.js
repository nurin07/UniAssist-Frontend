const HomePage = ({ setCurrentPage }) => {
  return (
    <div className="pt-20 min-h-screen bg-yellow-50">
      <div className="max-w-6xl mx-auto px-4">
        <section className="text-center py-16">
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-black to-red-800 bg-clip-text text-transparent">
            Find Your Perfect University
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            UniAssist helps Nepali students discover the best-fit international
            universities for their desired courses through personalized
            recommendations.
          </p>
          <button
            onClick={() => setCurrentPage("form")}
            className="inline-flex items-center gap-2 bg-red-800 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-900 transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            Get Started <span>→</span>
          </button>
        </section>

        <section className="grid md:grid-cols-3 gap-8 mt-16 pb-16">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 hover:-translate-y-2 hover:shadow-xl transition-all">
            <div className="w-12 h-12 bg-red-800 rounded-xl flex items-center justify-center text-white text-2xl mb-6">
              🎯
            </div>
            <h3 className="text-xl font-semibold mb-4">Smart Matching</h3>
            <p className="text-gray-600">
              Our algorithm considers your grades, test scores, and preferences
              to find universities where you'll thrive.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 hover:-translate-y-2 hover:shadow-xl transition-all">
            <div className="w-12 h-12 bg-red-800 rounded-xl flex items-center justify-center text-white text-2xl mb-6">
              🌍
            </div>
            <h3 className="text-xl font-semibold mb-4">Global Reach</h3>
            <p className="text-gray-600">
              Explore opportunities across top universities accross the globe.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 hover:-translate-y-2 hover:shadow-xl transition-all">
            <div className="w-12 h-12 bg-red-800 rounded-xl flex items-center justify-center text-white text-2xl mb-6">
              📊
            </div>
            <h3 className="text-xl font-semibold mb-4">Data-Driven</h3>
            <p className="text-gray-600">
              Get recommendations based on real admission data and success rates
              for Nepali students.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;

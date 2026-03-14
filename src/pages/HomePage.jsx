import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import MapSection from '../components/MapSection';
import PlaceCard from '../components/PlaceCard';
import placeService from '../services/placeService';

/**
 * Home page component displaying hero section, featured places, and map.
 */
const HomePage = () => {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPlaces();
  }, []);

  /**
   * Load tourist places from the API.
   */
  const loadPlaces = async () => {
    try {
      const data = await placeService.getAllPlaces();
      setPlaces(data.slice(0, 6)); // Show first 6 places on home page
    } catch (error) {
      setError('Failed to load places. Please try again later.');
      console.error('Error loading places:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <HeroSection />

      {/* Featured Places Section */}
      <section id="places" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              🌟 Featured Tourist Places
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover the most popular attractions in Bhopal, from ancient temples
              to beautiful lakes and historical monuments. Each destination tells a unique story
              of Bhopal's rich cultural heritage.
            </p>
          </div>

          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
              <p className="mt-4 text-gray-600 text-lg">Loading amazing places...</p>
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <div className="bg-red-50 border border-red-200 rounded-xl p-8 max-w-md mx-auto">
                <div className="text-6xl mb-4">😔</div>
                <p className="text-red-600 font-medium mb-4">{error}</p>
                <button
                  onClick={loadPlaces}
                  className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {places.map((place, index) => (
                  <div
                    key={place.id}
                    className="animate-fade-in-up"
                    style={{animationDelay: `${index * 0.1}s`}}
                  >
                    <PlaceCard place={place} />
                  </div>
                ))}
              </div>

              <div className="text-center">
                <Link
                  to="/places"
                  className="group inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
                >
                  <span>View All Places</span>
                  <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Why Choose Bhopal Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose Bhopal?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the perfect blend of history, nature, and culture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              <div className="text-5xl mb-4">🏛️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Rich History</h3>
              <p className="text-gray-600">Explore ancient monuments and historical sites dating back centuries</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              <div className="text-5xl mb-4">🏞️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Natural Beauty</h3>
              <p className="text-gray-600">Stunning lakes, parks, and natural landscapes await your discovery</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              <div className="text-5xl mb-4">🍽️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Local Cuisine</h3>
              <p className="text-gray-600">Savor authentic Bhopali dishes and traditional delicacies</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              <div className="text-5xl mb-4">🎭</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Cultural Heritage</h3>
              <p className="text-gray-600">Immerse yourself in the vibrant culture and traditions of Madhya Pradesh</p>
            </div>
          </div>
        </div>
      </section>

      <MapSection />
    </div>
  );
};

export default HomePage;
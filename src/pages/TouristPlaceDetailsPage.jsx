import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ReviewList from '../components/ReviewList';
import ReviewForm from '../components/ReviewForm';
import placeService from '../services/placeService';

// asset images
import upperLakeImg from '../assets/upper_lake.jpeg';
import tajImg from '../assets/tajul_majid.jpeg';
import manuImg from '../assets/manuabhan_temple.jpeg';
import vanImg from '../assets/van_vihar .jpeg';
import birlaImg from '../assets/birla_temple.jpeg';
import bhojpurImg from '../assets/bhojpur-temple.jpeg';
import sanchiImg from '../assets/sanchi_stupa.jpeg';
import placeholderImg from '../assets/frontpage.svg';


/**
 * Detailed page for a specific tourist place.
 * Shows place information, images, reviews, and review form.
 */
const TouristPlaceDetailsPage = () => {
  const { id } = useParams();
  const [place, setPlace] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // map place names to asset images
  const imageMap = {
    'Upper Lake': upperLakeImg,
    'Taj-ul-Masajid': tajImg,
    'Manuabhan Tekri': manuImg,
    'Van Vihar National Park': vanImg,
    'Birla Temple': birlaImg,
    'Bhojpur Temple': bhojpurImg,
    'Sanchi Stupa': sanchiImg,
  };

  const getImage = () => {
    if (place) {
      return imageMap[place.name] || place.imageUrl || placeholderImg;
    }
    return placeholderImg;
  };

  useEffect(() => {
    loadPlaceDetails();
    loadReviews();
  }, [id]);

  /**
   * Load tourist place details from the API.
   */
  const loadPlaceDetails = async () => {
    try {
      const data = await placeService.getPlaceById(id);
      setPlace(data);
    } catch (error) {
      setError('Failed to load place details');
      console.error('Error loading place:', error);
    }
  };

  /**
   * Load reviews for the tourist place.
   */
  const loadReviews = async () => {
    try {
      const data = await placeService.getPlaceReviews(id);
      setReviews(data);
    } catch (error) {
      console.error('Error loading reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle review submission by refreshing reviews.
   */
  const handleReviewSubmitted = () => {
    loadReviews();
    loadPlaceDetails(); // Refresh place data to update rating
  };

  /**
   * Render star rating display.
   * @param {number} rating - Rating value
   * @returns {JSX.Element} Star rating component
   */
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <span
          key={i}
          className={i < Math.floor(rating) ? "text-yellow-400 text-xl" : "text-gray-300 text-xl"}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
          <p className="mt-4 text-gray-600 text-lg">Loading amazing place details...</p>
        </div>
      </div>
    );
  }

  if (error || !place) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-red-50 border border-red-200 rounded-xl p-8 max-w-md mx-auto">
            <div className="text-6xl mb-4">😔</div>
            <p className="text-red-600 font-medium mb-4">{error || 'Place not found'}</p>
            <button
              onClick={() => window.history.back()}
              className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Image Section */}
      <div className="relative h-80 md:h-96 overflow-hidden">
        <img
          src={getImage()}
          alt={place.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

        {/* Place Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
              {place.name}
            </h1>
            <div className="flex items-center space-x-4">
              <div className="flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                {renderStars(place.averageRating || 0)}
                <span className="ml-2 text-white font-semibold">
                  {place.averageRating?.toFixed(1) || '0.0'}
                </span>
              </div>
              <span className="text-white/90 font-medium">
                {place.reviewCount || 0} reviews
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Place Information Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Description Card */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 p-3 rounded-xl mr-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">About This Place</h2>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">{place.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                  <svg className="w-5 h-5 text-gray-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Location
                </h3>
                <p className="text-gray-600">{place.location}</p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                  <svg className="w-5 h-5 text-gray-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                  Rating
                </h3>
                <div className="flex items-center">
                  {renderStars(place.averageRating || 0)}
                  <span className="ml-2 text-gray-600 font-medium">
                    {place.averageRating?.toFixed(1) || '0.0'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats Card */}
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-xl font-bold mb-6">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Total Reviews</span>
                <span className="font-bold text-xl">{place.reviewCount || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Average Rating</span>
                <span className="font-bold text-xl">{place.averageRating?.toFixed(1) || '0.0'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Location</span>
                <span className="font-bold text-lg">Bhopal</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/20">
              <div className="text-center">
                <div className="text-4xl mb-2">🏛️</div>
                <p className="text-blue-100 text-sm">Part of Bhopal's Rich Heritage</p>
              </div>
            </div>
          </div>
        </div>

        {/* History Section */}
        {place.history && (
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 border border-gray-100">
            <div className="flex items-center mb-6">
              <div className="bg-amber-100 p-3 rounded-xl mr-4">
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Historical Significance</h2>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">{place.history}</p>
          </div>
        )}

        {/* Reviews Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="flex items-center mb-8">
            <div className="bg-green-100 p-3 rounded-xl mr-4">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Reviews & Feedback</h2>
          </div>

          <ReviewForm placeId={id} onReviewSubmitted={handleReviewSubmitted} />
          <ReviewList reviews={reviews} />
        </div>
      </div>
    </div>
  );
};

export default TouristPlaceDetailsPage;
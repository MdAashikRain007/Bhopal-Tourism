import { useEffect, useState } from 'react';
import PlaceCard from '../components/PlaceCard';
import placeService from '../services/placeService';

/**
 * Page displaying all tourist places in a grid layout.
 */
const TouristPlacesPage = () => {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPlaces();
  }, []);

  /**
   * Load all tourist places from the API.
   */
  const loadPlaces = async () => {
    try {
      const data = await placeService.getAllPlaces();
      setPlaces(data);
    } catch (error) {
      setError('Failed to load places');
      console.error('Error loading places:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Tourist Places in Bhopal
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore the rich cultural heritage and natural beauty of Bhopal.
            From ancient temples to serene lakes, discover what makes this city special.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p className="mt-2 text-gray-600">Loading places...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-red-600">{error}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {places.map((place) => (
              <PlaceCard key={place.id} place={place} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TouristPlacesPage;
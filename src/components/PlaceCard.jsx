import { Link } from 'react-router-dom';
import upperLakeImg from '../assets/upper_lake.jpeg';
import tajImg from '../assets/tajul_majid.jpeg';
import manuabhanImg from '../assets/manuabhan_temple.jpeg';
import vanImg from '../assets/van_vihar .jpeg';
import birlaImg from '../assets/birla_temple.jpeg';
import sanchiImg from '../assets/sanchi_stupa.jpeg';
import goharImg from '../assets/gohar_mahal.jpeg';
import bhojpurImg from '../assets/bhojpur-temple.jpeg';
import placeholderImg from '../assets/frontpage.svg';

/**
 * Card component to display tourist place information.
 * Shows place name, image, description, rating, and link to details.
 */
const PlaceCard = ({ place }) => {
  // map place names to asset images
  const imageMap = {
    'Upper Lake': upperLakeImg,
    'Taj-ul-Masajid': tajImg,
    'Van Vihar National Park': vanImg,
    'Birla Temple': birlaImg,
    'Sanchi Stupa': sanchiImg,
    'Gohar Mahal': goharImg,
    'Manuabhan Tekri': manuabhanImg,
    'Bhojpur Temple': bhojpurImg,
  };

  const getImage = () => {
    if (imageMap[place.name]) return imageMap[place.name];
    // fallback to provided url or placeholder
    return place.imageUrl || placeholderImg;
  };

  /**
   * Render star rating display.
   * @param {number} rating - Average rating value
   * @returns {JSX.Element} Star rating component
   */
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span key={i} className="text-yellow-400 drop-shadow-sm">⭐</span>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <span key="half" className="text-yellow-400 drop-shadow-sm">⭐</span>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <span key={`empty-${i}`} className="text-gray-300">☆</span>
      );
    }

    return stars;
  };

  return (
    <div className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-gray-100">
      <div className="relative h-56 bg-linear-to-br from-gray-100 to-gray-200 overflow-hidden">
        <img
          src={getImage()}
          alt={place.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Rating badge */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-lg">
          <div className="flex items-center space-x-1">
            <span className="text-yellow-500 text-sm">⭐</span>
            <span className="text-gray-800 font-semibold text-sm">
              {place.averageRating?.toFixed(1) || '0.0'}
            </span>
          </div>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
          {place.name}
        </h3>

        <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
          {place.description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="flex items-center">
              {renderStars(place.averageRating || 0)}
            </div>
            <span className="text-sm text-gray-500 font-medium">
              ({place.reviewCount || 0})
            </span>
          </div>
        </div>

        <Link
          to={`/places/${place.id}`}
          className="group/btn inline-flex items-center w-full bg-linear-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl justify-center"
        >
          <span>View Details</span>
          <svg className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default PlaceCard;
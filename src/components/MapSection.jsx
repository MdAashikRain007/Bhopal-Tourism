/**
 * Map section component showing Bhopal location.
 * Displays a map image and location information.
 */
import mapImage from '../assets/map2.png';

const MapSection = () => {
  return (
    <div id="map" className="bg-linear-to-br from-green-50 to-emerald-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-linear-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            🗺️ Explore Bhopal's Location
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover Bhopal's strategic location in the heart of India, known as the "City of Lakes"
            and a gateway to incredible historical and natural wonders.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Map Image */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
            <div className="p-6 bg-linear-to-r from-green-600 to-emerald-600 text-white">
              <h3 className="text-2xl font-bold mb-2">📍 Bhopal Location</h3>
              <p className="text-green-100">Central India - Madhya Pradesh</p>
            </div>
            <div className="relative h-64 sm:h-80 lg:h-80 xl:h-176 bg-linear-to-br from-gray-100 to-gray-200 overflow-hidden">
              <img
                src={mapImage}
                alt="Map of Bhopal location"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent"></div>
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg">
                <div className="text-sm font-semibold text-gray-800">Bhopal, India</div>
                <div className="text-xs text-gray-600">23.2599° N, 77.4126° E</div>
              </div>
            </div>
          </div>

          {/* Location Information */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
              <div className="flex items-center mb-6">
                <div className="bg-blue-100 p-3 rounded-xl mr-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Geographical Facts</h3>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">State</span>
                  <span className="font-semibold text-gray-900">Madhya Pradesh</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Region</span>
                  <span className="font-semibold text-gray-900">Central India</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Coordinates</span>
                  <span className="font-semibold text-gray-900">23.2599° N, 77.4126° E</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Elevation</span>
                  <span className="font-semibold text-gray-900">527 meters</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">Time Zone</span>
                  <span className="font-semibold text-gray-900">IST (UTC+5:30)</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
              <div className="flex items-center mb-6">
                <div className="bg-purple-100 p-3 rounded-xl mr-4">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Connectivity</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-linear-to-br from-blue-50 to-indigo-50 rounded-xl">
                  <div className="text-2xl mb-2">✈️</div>
                  <div className="font-semibold text-gray-900">Airport</div>
                  <div className="text-sm text-gray-600">Rajiv Gandhi International</div>
                </div>
                <div className="text-center p-4 bg-linear-to-br from-green-50 to-emerald-50 rounded-xl">
                  <div className="text-2xl mb-2">🚂</div>
                  <div className="font-semibold text-gray-900">Railway</div>
                  <div className="text-sm text-gray-600">Bhopal Junction</div>
                </div>
                <div className="text-center p-4 bg-linear-to-br from-yellow-50 to-orange-50 rounded-xl">
                  <div className="text-2xl mb-2">🚌</div>
                  <div className="font-semibold text-gray-900">Bus Stand</div>
                  <div className="text-sm text-gray-600">ISBT Bhopal</div>
                </div>
                <div className="text-center p-4 bg-linear-to-br from-red-50 to-pink-50 rounded-xl">
                  <div className="text-2xl mb-2">🚗</div>
                  <div className="font-semibold text-gray-900">Highways</div>
                  <div className="text-sm text-gray-600">NH-12, NH-86</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Nearby Attractions */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">🏛️ Nearby Attractions</h3>
            <p className="text-gray-600">Explore these amazing destinations within driving distance from Bhopal</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-linear-to-br from-blue-50 to-indigo-50 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              <div className="text-4xl mb-3">🏛️</div>
              <h4 className="font-bold text-gray-900 mb-2">Sanchi Stupa</h4>
              <p className="text-sm text-gray-600 mb-2">46 km • UNESCO World Heritage Site</p>
              <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">2-3 hours</span>
            </div>
            <div className="text-center p-6 bg-linear-to-br from-green-50 to-emerald-50 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              <div className="text-4xl mb-3">🏞️</div>
              <h4 className="font-bold text-gray-900 mb-2">Pachmarhi</h4>
              <p className="text-sm text-gray-600 mb-2">210 km • Queen of Satpura</p>
              <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">4-5 hours</span>
            </div>
            <div className="text-center p-6 bg-linear-to-br from-purple-50 to-pink-50 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              <div className="text-4xl mb-3">🏰</div>
              <h4 className="font-bold text-gray-900 mb-2">Bhimbetka Caves</h4>
              <p className="text-sm text-gray-600 mb-2">65 km • Rock Art Heritage</p>
              <span className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium">2 hours</span>
            </div>
            <div className="text-center p-6 bg-linear-to-br from-yellow-50 to-orange-50 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              <div className="text-4xl mb-3">🌅</div>
              <h4 className="font-bold text-gray-900 mb-2">Jabalpur</h4>
              <p className="text-sm text-gray-600 mb-2">290 km • Marble City</p>
              <span className="inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium">5-6 hours</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapSection;
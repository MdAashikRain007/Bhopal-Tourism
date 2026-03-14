import api from './api';

/**
 * Service for handling tourist place related API calls.
 */
class PlaceService {

  /**
   * Get all tourist places.
   * @returns {Promise<Array>} List of tourist places with ratings
   */
  async getAllPlaces() {
    try {
      const response = await api.get('/places');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }

  /**
   * Get tourist place by ID.
   * @param {number} id - Tourist place ID
   * @returns {Promise<Object>} Tourist place details
   */
  async getPlaceById(id) {
    try {
      const response = await api.get(`/places/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }

  /**
   * Get reviews for a specific tourist place.
   * @param {number} placeId - Tourist place ID
   * @returns {Promise<Array>} List of reviews
   */
  async getPlaceReviews(placeId) {
    try {
      const response = await api.get(`/places/${placeId}/reviews`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }

  /**
   * Create a new review for a tourist place.
   * @param {number} placeId - Tourist place ID
   * @param {Object} reviewData - Review data
   * @param {number} reviewData.rating - Rating (1-5)
   * @param {string} reviewData.comment - Review comment
   * @returns {Promise<Object>} Created review
   */
  async createReview(placeId, reviewData) {
    try {
      const response = await api.post(`/places/${placeId}/reviews`, reviewData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }

  /**
   * Generate AI review for a tourist place.
   * @param {number} placeId - Tourist place ID
   * @returns {Promise<string>} Generated review text
   */
  async generateAiReview(placeId) {
    try {
      const response = await api.post(`/places/${placeId}/ai/generate-review`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
}

export default new PlaceService();
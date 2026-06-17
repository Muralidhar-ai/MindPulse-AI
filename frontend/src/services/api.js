import axios from 'axios';

// Get API base URL from env variables, or default to localhost:8000
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  /**
   * Submit a new daily mental wellness check-in.
   * @param {Object} checkInData 
   */
  async createCheckIn(checkInData) {
    try {
      const response = await apiClient.post('/checkin', checkInData);
      return response.data;
    } catch (error) {
      console.error('API createCheckIn error:', error);
      throw error.response?.data?.detail || 'Failed to submit check-in. Please try again.';
    }
  },

  /**
   * Fetch all previous check-ins.
   */
  async getCheckIns() {
    try {
      const response = await apiClient.get('/checkins');
      return response.data;
    } catch (error) {
      console.error('API getCheckIns error:', error);
      throw error.response?.data?.detail || 'Failed to retrieve check-in history.';
    }
  },
};

import apiClient from './apiClient';

export const getTickets = async (page = 1) => {
  try {
    const response = await apiClient.get('/tickets', {
      params: {
        page,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching tickets:', error);
    throw error;
  }
};

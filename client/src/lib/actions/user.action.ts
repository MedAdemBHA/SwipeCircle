import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export const getTopExchangers = async () => {
  try {
    const response = await axios.get(`${API_URL}/users/top-exchangers`);
    return response.data;
  } catch (error) {
    console.error("Error fetching top exchangers:", error);
    throw error;
  }
};

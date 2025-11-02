import api from "../../services/api";

// Create exchange request
export const createExchangeRequest = async (data: {
  offeredProductId: string;
  requestedProductId: string;
  message?: string;
}) => {
  try {
    const response = await api.post("/exchange-requests/create", data);
    return response.data;
  } catch (error) {
    console.error("Error creating exchange request:", error);
    throw error;
  }
};

// Get sent exchange requests
export const getSentRequests = async () => {
  try {
    const response = await api.get("/exchange-requests/sent");
    return response.data;
  } catch (error) {
    console.error("Error fetching sent requests:", error);
    throw error;
  }
};

// Get received exchange requests
export const getReceivedRequests = async () => {
  try {
    const response = await api.get("/exchange-requests/received");
    return response.data;
  } catch (error) {
    console.error("Error fetching received requests:", error);
    throw error;
  }
};

// Accept exchange request
export const acceptExchangeRequest = async (id: string) => {
  try {
    const response = await api.put(`/exchange-requests/${id}/accept`);
    return response.data;
  } catch (error) {
    console.error("Error accepting exchange request:", error);
    throw error;
  }
};

// Reject exchange request
export const rejectExchangeRequest = async (id: string) => {
  try {
    const response = await api.put(`/exchange-requests/${id}/reject`);
    return response.data;
  } catch (error) {
    console.error("Error rejecting exchange request:", error);
    throw error;
  }
};

// Cancel exchange request
export const cancelExchangeRequest = async (id: string) => {
  try {
    const response = await api.put(`/exchange-requests/${id}/cancel`);
    return response.data;
  } catch (error) {
    console.error("Error cancelling exchange request:", error);
    throw error;
  }
};
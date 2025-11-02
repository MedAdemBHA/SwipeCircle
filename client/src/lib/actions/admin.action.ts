import api from "../../services/api";
import {
  AdminDashboardStats,
  User,
  Product,
  ProductsResponse,
  UserRole,
} from "../../types";

// Get dashboard statistics
export const getDashboardStats = async (): Promise<AdminDashboardStats> => {
  try {
    const response = await api.get("/admin/dashboard");
    return response.data;
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    throw error;
  }
};

// Get all users
export const getAllUsers = async (params?: {
  page?: number;
  limit?: number;
  search?: string;
  role?: UserRole;
}): Promise<{ users: User[]; pagination: any }> => {
  try {
    const response = await api.get("/admin/users", { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};

// Get user details
export const getUserDetails = async (
  userId: string
): Promise<{ user: User; exchanges: any[] }> => {
  try {
    const response = await api.get(`/admin/users/${userId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching user details:", error);
    throw error;
  }
};

// Update user role
export const updateUserRole = async (
  userId: string,
  role: UserRole
): Promise<User> => {
  try {
    const response = await api.put(`/admin/users/${userId}/role`, { role });
    return response.data;
  } catch (error) {
    console.error("Error updating user role:", error);
    throw error;
  }
};

// Delete user
export const deleteUser = async (userId: string): Promise<void> => {
  try {
    await api.delete(`/admin/users/${userId}`);
  } catch (error) {
    console.error("Error deleting user:", error);
    throw error;
  }
};

// Get all products (admin)
export const getAllProductsAdmin = async (params?: {
  page?: number;
  limit?: number;
  contentType?: string;
  rarity?: string;
  status?: string;
  search?: string;
}): Promise<ProductsResponse> => {
  try {
    const response = await api.get("/admin/products", { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

// Delete product (admin)
export const deleteProductAdmin = async (productId: string): Promise<void> => {
  try {
    await api.delete(`/admin/products/${productId}`);
  } catch (error) {
    console.error("Error deleting product:", error);
    throw error;
  }
};

// Update product status (admin)
export const updateProductStatus = async (
  productId: string,
  status: string
): Promise<Product> => {
  try {
    const response = await api.put(`/admin/products/${productId}/status`, {
      status,
    });
    return response.data;
  } catch (error) {
    console.error("Error updating product status:", error);
    throw error;
  }
};

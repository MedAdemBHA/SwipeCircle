import api from "../../services/api";
import {
  Product,
  ProductsResponse,
  ContentType,
  Rarity,
  Condition,
  ProductStatus,
} from "../../types";

// Get all products with filters
export const getProducts = async (params?: {
  contentType?: ContentType;
  rarity?: Rarity;
  condition?: Condition;
  minPrice?: number;
  maxPrice?: number;
  status?: ProductStatus;
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}): Promise<ProductsResponse> => {
  try {
    const response = await api.get("/products/all", { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

// Get product by ID
export const getProductById = async (id: string): Promise<Product> => {
  try {
    const response = await api.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching product:", error);
    throw error;
  }
};

// Create new product
export const createProduct = async (formData: FormData): Promise<Product> => {
  try {
    const response = await api.post("/products/create", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error creating product:", error);
    throw error;
  }
};

// Update product
export const updateProduct = async (
  id: string,
  formData: FormData
): Promise<Product> => {
  try {
    const response = await api.put(`/products/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error updating product:", error);
    throw error;
  }
};

// Delete product
export const deleteProduct = async (id: string) => {
  try {
    await api.delete(`/products/${id}`);
  } catch (error) {
    console.error("Error deleting product:", error);
    throw error;
  }
};

// Toggle product availability
export const toggleProductAvailability = async (id: string) => {
  try {
    const response = await api.patch(`/products/${id}/toggle-availability`);
    return response.data;
  } catch (error) {
    console.error("Error toggling product availability:", error);
    throw error;
  }
};

// Get user's products
export const getUserProducts = async (): Promise<Product[]> => {
  try {
    const response = await api.get("/products/user/my-products");
    return response.data;
  } catch (error) {
    console.error("Error fetching user products:", error);
    throw error;
  }
};

// Get rare products
export const getRareProducts = async (limit?: number): Promise<Product[]> => {
  try {
    const response = await api.get("/products/rare", {
      params: { limit },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching rare products:", error);
    throw error;
  }
};

// Get products by content type
export const getProductsByContentType = async (
  contentType: ContentType,
  page?: number,
  limit?: number
): Promise<ProductsResponse> => {
  try {
    const response = await api.get(`/products/type/${contentType}`, {
      params: { page, limit },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching products by type:", error);
    throw error;
  }
};

// Add to wishlist
export const addToWishlist = async (productId: string): Promise<void> => {
  try {
    await api.post("/products/wishlist/add", { productId });
  } catch (error) {
    console.error("Error adding to wishlist:", error);
    throw error;
  }
};

// Remove from wishlist
export const removeFromWishlist = async (productId: string): Promise<void> => {
  try {
    await api.delete(`/products/wishlist/${productId}`);
  } catch (error) {
    console.error("Error removing from wishlist:", error);
    throw error;
  }
};

// Get wishlist
export const getWishlist = async (): Promise<Product[]> => {
  try {
    const response = await api.get("/products/wishlist/my-wishlist");
    return response.data;
  } catch (error) {
    console.error("Error fetching wishlist:", error);
    throw error;
  }
};

// Get content types
export const getContentTypes = async () => {
  try {
    const response = await api.get("/content-types");
    return response.data;
  } catch (error) {
    console.error("Error fetching content types:", error);
    throw error;
  }
};

import apiClient from "./apiClient";
import type { Response, PaginatedResult } from "../types/api/common";
import type { Category } from "../types/entities/category";

export const getCategories = async (): Promise<PaginatedResult<Category>> => {
  try {
    const response = await apiClient.get<Response<PaginatedResult<Category>>>('/categories');

    if (response.data.isSuccess && response.data.data) {
      return response.data.data;
    }

    throw new Error(response.data.message || 'Failed to fetch categories');
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};
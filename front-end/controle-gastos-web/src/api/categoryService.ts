import api from "./axios";
import type { Category } from "../types/category";

export interface CreateCategoryDto {
  description: string;
  purpose: number;
}

export const getCategories = async (): Promise<Category[]> => {
  const response = await api.get("/category/viewAll");
  return response.data;
};

export const createCategory = async (data: CreateCategoryDto) => {
  return api.post("/category/create", data);
};

export const deleteCategory = async (id: number) => {
  await api.delete(`/categories/${id}`);
};

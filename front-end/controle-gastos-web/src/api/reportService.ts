import api from "./axios";
import type { PeoplesReport, CategoriesReport } from "../types/report";

export const getPeoplesReport = async (): Promise<PeoplesReport> => {
  const response = await api.get("/report/peoples");
  return response.data;
};

export const getCategoriesReport = async (): Promise<CategoriesReport> => {
  const response = await api.get("/report/categories");
  return response.data;
};
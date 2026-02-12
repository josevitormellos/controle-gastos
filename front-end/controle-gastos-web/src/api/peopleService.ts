import api from "./axios";
import type { People } from "../types/people";

export interface CreatePersonDto {
  name: string;
  birthDate: string;
}

export const getPeoples = async (): Promise<People[]> => {
  const response = await api.get("/people/viewAll");
  return response.data;
};

export const createPeople = async (data: CreatePersonDto) => {
  return api.post("/people/create", data);
};

export const updatePeople = async ( data: {
  id: number;
  name: string;
  birthDate: string;
}) => {
  await api.put(`/people/update`, data);
};

export const deletePeople = async (id: number) => {
  await api.delete(`/people/${id}`);
};
import api from "./axios";
import type { Transaction, TypeTransaction } from "../types/transaction";

export interface CreateTransactionDto {
  description: string;
  value: number;
  type: TypeTransaction;
  peopleId: number;
  categoryId: number;
}

export const getTransactions = async (): Promise<Transaction[]> => {
  const response = await api.get("/transaction/viewAll");
  return response.data;
};

export const createTransaction = async (data: CreateTransactionDto) => {
  return api.post("/transaction/create", data);
};

export const deleteTransaction = async (id: number) => {
  await api.delete(`/transaction/${id}`);
};

export type TypeTransaction = 1 | 2; // 1 = Expense, 2 = Income

export interface Transaction {
  id: number;
  description: string;
  value: number;
  type: TypeTransaction;
  peopleName: string;
  categoryDescription: string;
}

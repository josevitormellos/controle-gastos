export interface PeopleTotals {
  peopleId: number;
  peopleName: string;
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

export interface PeoplesReport {
  peoples: PeopleTotals[];
  grandTotalIncome: number;
  grandTotalExpense: number;
  grandBalance: number;
}

export interface CategoryTotals {
  categoryId: number;
  categoryDescription: string;
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

export interface CategoriesReport {
  categories: CategoryTotals[];
  grandTotalIncome: number;
  grandTotalExpense: number;
  grandBalance: number;
}
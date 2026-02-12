export type PurposeCategory = 1 | 2 | 3;

export const CategoryPurposeLabel: Record<PurposeCategory, string> = {
  1: "Despesa",
  2: "Receita",
  3: "Ambos",
};

export interface Category {
  id: number;
  description: string;
  purpose: PurposeCategory;
}
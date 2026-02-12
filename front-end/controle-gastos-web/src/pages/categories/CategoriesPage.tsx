import { useEffect, useState } from "react";
import { getCategories } from "../../api/categoryService";
import type { Category } from "../../types/category";

import CategoryFormPanel from "./CategoryFormPanel";
import CategoryListPanel from "./CategoryListPanel";

type Props = {
  onSaved: () => void;
};

export default function CategoriesPage({ onSaved }: Props) {
  const [categories, setCategories] = useState<Category[]>([]);

  const loadData = async () => {
    const data = await getCategories();
    setCategories(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h2>Categoria</h2>

      <CategoryFormPanel
        onSaved={() => {
          loadData();
          onSaved();
        }}
      />

      <CategoryListPanel categories={categories} onDeleted={loadData}/>
    </div>
  );
}

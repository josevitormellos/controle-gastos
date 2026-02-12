import { useEffect, useState } from "react";
import { deleteCategory } from "../../api/categoryService";
import type { Category } from "../../types/category";

import CollapsiblePanel from "../../components/CollapsiblePanel";
import FormField from "../../components/FormField";
import Input from "../../components/Input";
import Button from "../../components/Button";

type Props = {
  categories: Category[];
  onDeleted: () => void;
};

const ITEMS_PER_PAGE = 10;

export default function CategoryListPanel({ categories, onDeleted }: Props) {
  const [filterName, setFilterName] = useState("");
  const [filteredCategories, setFilteredCategories] = useState<Category[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setFilteredCategories(categories);
    setCurrentPage(1);
  }, [categories]);

  const handleFilter = () => {
    const filtered = categories.filter(c =>
      c.description.toLowerCase().includes(filterName.toLowerCase())
    );

    setFilteredCategories(filtered);
    setCurrentPage(1);
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Tem certeza que deseja excluir esta categoria?"
    );

    if (!confirmed) return;

    await deleteCategory(id);
    onDeleted();
  };

  const totalPages = Math.ceil(filteredCategories.length / ITEMS_PER_PAGE);

  const paginatedCategories = filteredCategories.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const th = {
    padding: "0.75rem",
    textAlign: "left" as const,
    fontWeight: 600,
    fontSize: "0.9rem",
  };

  const td = {
    padding: "0.75rem",
    fontSize: "0.9rem",
  };

  return (
    <CollapsiblePanel title="Lista de Categorias">
      {/* Filtro */}
      <FormField label="Filtrar por descrição">
        <Input
          value={filterName}
          onChange={(e) => setFilterName(e.target.value)}
        />
      </FormField>

      <div style={{ textAlign: "center", marginBottom: "1rem" }}>
        <Button type="button" onClick={handleFilter}>
          Filtrar
        </Button>
      </div>

      {/* Tabela */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f3f4f6" }}>
            <th style={th}>Descrição</th>
            <th style={th}>Propósito</th>
            <th style={th}>Ações</th>
          </tr>
        </thead>

        <tbody>
          {paginatedCategories.map((c) => (
            <tr key={c.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
              <td style={td}>{c.description}</td>
              <td style={td}>
                {c.purpose === 1 && "Despesa"}
                {c.purpose === 2 && "Receita"}
                {c.purpose === 3 && "Ambos"}
              </td>
              <td style={td}>
                <Button
                  type="button"
                  onClick={() => handleDelete(c.id)}
                >
                  Excluir
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Paginação */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "0.75rem",
          marginTop: "1rem",
        }}
      >
        <Button
          type="button"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
        >
          Anterior
        </Button>

        <span style={{ alignSelf: "center" }}>
          Página {currentPage} de {totalPages}
        </span>

        <Button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
        >
          Próxima
        </Button>
      </div>
    </CollapsiblePanel>
  );
}

import { useEffect, useState } from "react";
import { deletePeople } from "../../api/peopleService";
import type { People } from "../../types/people";

import CollapsiblePanel from "../../components/CollapsiblePanel";
import FormField from "../../components/FormField";
import Input from "../../components/Input";
import Button from "../../components/Button";

type Props = {
  peoples: People[];
  onEdit: (p: People) => void;
  onDeleted: () => void;
};

const ITEMS_PER_PAGE = 10;

export default function PeopleListPanel({ peoples,onEdit, onDeleted }: Props) {
  const [filterName, setFilterName] = useState("");
  const [filteredPeoples, setFilteredPeoples] = useState<People[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setFilteredPeoples(peoples);
    setCurrentPage(1);
  }, [peoples]);

  const handleFilter = () => {
    const filtered = peoples.filter(p =>
      p.name.toLowerCase().includes(filterName.toLowerCase())
    );

    setFilteredPeoples(filtered);
    setCurrentPage(1);
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Tem certeza que deseja excluir esta pessoa? Todas as transações associadas também serão removidas."
    );

    if (!confirmed) return;

    await deletePeople(id);
    onDeleted();
  };

  const totalPages = Math.ceil(filteredPeoples.length / ITEMS_PER_PAGE);

  const paginatedPeoples = filteredPeoples.slice(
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
    <CollapsiblePanel title="Lista de Pessoas">
      <FormField label="Filtrar por nome">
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

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f3f4f6" }}>
            <th style={th}>Nome</th>
            <th style={th}>Data de Nascimento</th>
            <th style={th}>Ações</th>
          </tr>
        </thead>

        <tbody>
          {paginatedPeoples.map(p => (
            <tr key={p.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
              <td style={td}>{p.name}</td>
              <td style={td}>
                {new Date(p.birthDate).toLocaleDateString("pt-BR")}
              </td>
              <td style={td}>
                <Button
                    type="button"
                    onClick={() => onEdit(p)}
                >
                    Editar
                </Button>

                <Button
                    type="button"
                    onClick={() => handleDelete(p.id)}
                    style={{ marginLeft: "0.5rem" }}
                >
                    Excluir
                </Button>
                </td>
            </tr>
          ))}
        </tbody>
      </table>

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
          onClick={() => setCurrentPage(p => p - 1)}
        >
          Anterior
        </Button>

        <span style={{ alignSelf: "center" }}>
          Página {currentPage} de {totalPages}
        </span>

        <Button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(p => p + 1)}
        >
          Próxima
        </Button>
      </div>
    </CollapsiblePanel>
  );
}

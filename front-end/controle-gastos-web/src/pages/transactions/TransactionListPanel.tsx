import { useEffect, useState } from "react";
import { deleteTransaction } from "../../api/transactionService";
import type { Transaction } from "../../types/transaction";

import CollapsiblePanel from "../../components/CollapsiblePanel";
import FormField from "../../components/FormField";
import Select from "../../components/Select";
import Button from "../../components/Button";

const ITEMS_PER_PAGE = 10;

type Props = {
  transactions: Transaction[];
  peoples: { id: number; name: string }[];
  categories: { id: number; description: string }[];
  onDeleted: () => void;
};

export default function TransactionListPanel({
  transactions,
  peoples,
  categories,
  onDeleted,
}: Props) {
  const [currentPage, setCurrentPage] = useState(1);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);

const [peopleFilter, setPeopleFilter] = useState<string>("");
const [categoryFilter, setCategoryFilter] = useState<string>("");

 useEffect(() => {
  let filtered = transactions;

  if (peopleFilter !== "") {
    filtered = filtered.filter(
      t => t.peopleName === peopleFilter
    );
  }

  if (categoryFilter !== "") {
    filtered = filtered.filter(
      t => t.categoryDescription === categoryFilter
    );
  }

  setFilteredTransactions(filtered);
  setCurrentPage(1);
}, [peopleFilter, categoryFilter, transactions]);


  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Tem certeza que deseja excluir esta transação?"
    );

    if (!confirmed) return;

    await deleteTransaction(id);
    onDeleted();
  };

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);

  const totalPages = Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE);

  const paginatedTransactions = filteredTransactions.slice(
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
    <CollapsiblePanel title="Histórico de Transações">

      <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
        <FormField label="Pessoa">
         <Select
            value={peopleFilter}
            onChange={e => setPeopleFilter(e.target.value)}
            >
            <option value="">Todas</option>
            {peoples.map(p => (
                <option key={p.id} value={p.name}>
                {p.name}
                </option>
            ))}
            </Select>
        </FormField>

        <FormField label="Categoria">
          <Select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            >
            <option value="">Todas</option>
            {categories.map(c => (
                <option key={c.id} value={c.description}>
                {c.description}
                </option>
            ))}
            </Select>
        </FormField>
      </div>


      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f3f4f6" }}>
            <th style={th}>Descrição</th>
            <th style={th}>Pessoa</th>
            <th style={th}>Categoria</th>
            <th style={th}>Valor</th>
            <th style={th}>Ações</th>
          </tr>
        </thead>

        <tbody>
          {paginatedTransactions.map(t => (
            <tr key={t.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
              <td style={td}>{t.description}</td>
              <td style={td}>{t.peopleName}</td>
              <td style={td}>{t.categoryDescription}</td>
              <td
                style={{
                  ...td,
                  fontWeight: "bold",
                  color: t.type === 1 ? "#dc2626" : "#16a34a",
                }}
              >
                {formatCurrency(t.value)}
              </td>
              <td style={td}>
                <Button
                  type="button"
                  onClick={() => handleDelete(t.id)}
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

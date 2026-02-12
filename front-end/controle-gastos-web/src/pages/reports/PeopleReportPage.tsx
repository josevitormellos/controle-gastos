import { useEffect, useState } from "react";
import { getPeoplesReport } from "../../api/reportService";
import type { PeoplesReport } from "../../types/report";

export default function PeoplesReportPage() {
   const [report, setReport] = useState<PeoplesReport | null>(null);

  useEffect(() => {
    getPeoplesReport().then(setReport);
  }, []);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 2,
    }).format(value);

  const th = {
    padding: "0.75rem",
    textAlign: "left" as const,
    fontWeight: 600,
    fontSize: "0.9rem",
    backgroundColor: "#f3f4f6",
  };

  const td = {
    padding: "0.75rem",
    fontSize: "0.9rem",
    borderBottom: "1px solid #e5e7eb",
  };

  if (!report) return <p>Carregando relatório...</p>;

  return (
    <div>
      <h2 style={{ marginBottom: "1rem" }}>Relatório por Pessoas</h2>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={th}>Pessoa</th>
            <th style={th}>Receitas</th>
            <th style={th}>Despesas</th>
            <th style={th}>Saldo</th>
          </tr>
        </thead>

        <tbody>
          {report.peoples.map(p => (
            <tr
              key={p.peopleId}
              onMouseEnter={e =>
                (e.currentTarget.style.background = "#f9fafb")
              }
              onMouseLeave={e =>
                (e.currentTarget.style.background = "transparent")
              }
            >
              <td style={td}>{p.peopleName}</td>
              <td style={{ ...td, color: "#16a34a" }}>
                {formatCurrency(p.totalIncome)}
              </td>
              <td style={{ ...td, color: "#dc2626" }}>
                {formatCurrency(p.totalExpense)}
              </td>
              <td
                style={{
                  ...td,
                  fontWeight: "bold",
                  color: p.balance < 0 ? "#dc2626" : "#16a34a",
                }}
              >
                {formatCurrency(p.balance)}
              </td>
            </tr>
          ))}
        </tbody>

        <tfoot>
          <tr style={{ backgroundColor: "#f3f4f6" }}>
            <th style={th}>Total Geral</th>
            <th style={{ ...th, color: "#16a34a" }}>
              {formatCurrency(report.grandTotalIncome)}
            </th>
            <th style={{ ...th, color: "#dc2626" }}>
              {formatCurrency(report.grandTotalExpense)}
            </th>
            <th
              style={{
                ...th,
                fontWeight: "bold",
                color:
                  report.grandBalance < 0 ? "#dc2626" : "#16a34a",
              }}
            >
              {formatCurrency(report.grandBalance)}
            </th>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

import type { Panel } from "../types/panel";

type Props = {
  active: Panel;
  onChange: (panel: Panel) => void;
};

export default function PanelMenu({ active, onChange }: Props) {
  const button = (id: Panel, label: string) => (
    <button
      onClick={() => onChange(id)}
      style={{
        padding: "0.6rem 1.2rem",
        borderRadius: "6px",
        border: "none",
        cursor: "pointer",
        background: active === id ? "#2563eb" : "#e5e7eb",
        color: active === id ? "#fff" : "#000",
        fontWeight: 500,
      }}
    >
      {label}
    </button>
  );

  return (
    <div
      style={{
        display: "flex",
        gap: "0.5rem",
        justifyContent: "center",
        marginBottom: "1.5rem",
        flexWrap: "wrap",
      }}
    >
      {button("peoples", "Pessoas")}
      {button("categories", "Categorias")}
      {button("transactions", "Transações")}
      {button("report-peoples", "Relatório Pessoas")}
      {button("report-categories", "Relatório Categorias")}
    </div>
  );
}

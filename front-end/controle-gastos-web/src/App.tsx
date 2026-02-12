import { useEffect, useState } from "react";

import PeoplesPage from "./pages/peoples/PeoplesPage";
import CategoriesPage from "./pages/categories/CategoriesPage";
import TransactionsPage from "./pages/transactions/TransactionsPage";
import PeoplesReportPage from "./pages/reports/PeopleReportPage";
import CategoriesReportPage from "./pages/reports/CategoryReportPage";

import PanelMenu from "./components/PanelMenu";
import type { Panel } from "./types/panel";

import { getPeoples } from "./api/peopleService";
import { getCategories } from "./api/categoryService";

import type { People } from "./types/people";
import type { Category } from "./types/category";

function App() {
  const [activePanel, setActivePanel] = useState<Panel>("peoples");

  const [peoples, setPeoples] = useState<People[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const loadPeoples = async () => setPeoples(await getPeoples());
  const loadCategories = async () => setCategories(await getCategories());

  useEffect(() => {
    loadPeoples();
    loadCategories();
  }, []);

  return (
  <div
    style={{
      minHeight: "100vh",
      background: "#f8fafc",
      display: "flex",
      justifyContent: "center",
    }}
  >
    <div
      style={{
        width: "100%",
        maxWidth: "1100px",
        padding: "2rem",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        Controle de Gastos Residenciais
      </h1>

      <PanelMenu active={activePanel} onChange={setActivePanel} />

      <div
        style={{
          marginTop: "1.5rem",
          background: "#fff",
          padding: "2rem",
          borderRadius: "12px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
        }}
      >
        {activePanel === "peoples" && (
          <PeoplesPage onSaved={loadPeoples} />
        )}

        {activePanel === "categories" && (
          <CategoriesPage onSaved={loadCategories} />
        )}

        {activePanel === "transactions" && (
          <TransactionsPage
            peoples={peoples}
            categories={categories}
          />
        )}

        {activePanel === "report-peoples" && <PeoplesReportPage />}

        {activePanel === "report-categories" && <CategoriesReportPage />}
      </div>
    </div>
  </div>
);

}

export default App;

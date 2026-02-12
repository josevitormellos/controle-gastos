import { useEffect, useState } from "react";
import { getTransactions } from "../../api/transactionService";
import type { Transaction } from "../../types/transaction";
import type { Category } from "../../types/category";
import type { People } from "../../types/people";

import TransactionFormPanel from "./TransactionFormPanel";
import TransactionListPanel from "./TransactionListPanel";

type Props = {
  peoples: People[];
  categories: Category[];
};

export default function TransactionsPage({ peoples, categories }: Props) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const loadData = async () => {
    const data = await getTransactions();
    setTransactions(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h2>Transações</h2>

      <TransactionFormPanel
        peoples={peoples}
        categories={categories}
        onSaved={loadData}
      />

    <TransactionListPanel
  transactions={transactions}
  peoples={peoples}
  categories={categories}
  onDeleted={loadData}
/>
    </div>
  );
}

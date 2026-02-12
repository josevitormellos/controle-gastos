import { useEffect, useState } from "react";
import { getPeoples } from "../../api/peopleService";
import type { People } from "../../types/people";

import PeopleFormPanel from "./PeopleFormPanel";
import PeopleListPanel from "./PeopleListPanel";

type Props = {
  onSaved: () => void;
};

export default function PeoplesPage({ onSaved }: Props) {
    const [peoples, setPeoples] = useState<People[]>([]);
    const [editingPeople, setEditingPeople] = useState<People | null>(null);
    const loadData = async () => {
    const data = await getPeoples();
        setPeoples(data);
    };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h2>Pessoas</h2>

      <PeopleFormPanel
        editingPeople={editingPeople}
        onSaved={() => {
          setEditingPeople(null);
          loadData();
        }}
        onCancelEdit={() => setEditingPeople(null)}
      />

      <PeopleListPanel
        peoples={peoples}
        onEdit={setEditingPeople}
        onDeleted={loadData}
      />
    </div>
  );
}

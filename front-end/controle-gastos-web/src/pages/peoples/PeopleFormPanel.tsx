import { useEffect, useState } from "react";
import { createPeople, updatePeople } from "../../api/peopleService";
import type { People } from "../../types/people";

import CollapsiblePanel from "../../components/CollapsiblePanel";
import FormField from "../../components/FormField";
import Input from "../../components/Input";
import Button from "../../components/Button";

type Props = {
 editingPeople: People | null;
  onSaved: () => void;
  onCancelEdit: () => void;
};

export default function PeopleFormPanel({ editingPeople,
  onSaved,
  onCancelEdit,}: Props) {
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const formatDateForInput = (date: string) => {
  return date.split("T")[0];
};

  useEffect(() => {
    if (editingPeople) {
      setName(editingPeople.name);
      setBirthDate(formatDateForInput(editingPeople.birthDate));
    } else {
      setName("");
      setBirthDate("");
    }
  }, [editingPeople]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingPeople) {
      await updatePeople({ id: editingPeople.id, name, birthDate });
    } else {
      await createPeople({ name, birthDate });
    }

    onSaved();
  };

   return (
    <CollapsiblePanel
      title={editingPeople ? "Editar Pessoa" : "Cadastro de Pessoa"}
      defaultOpen
    >
      <form onSubmit={handleSubmit}>
        <FormField label="Nome">
          <Input
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </FormField>

        <FormField label="Data de Nascimento">
          <Input
            type="date"
            value={birthDate}
            onChange={e => setBirthDate(e.target.value)}
            required
          />
        </FormField>

        <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
          <Button type="submit">
            {editingPeople ? "Atualizar Pessoa" : "Salvar Pessoa"}
          </Button>

          {editingPeople && (
            <Button
              type="button"
              style={{ marginLeft: "0.5rem" }}
              onClick={onCancelEdit}
            >
              Cancelar
            </Button>
          )}
        </div>
      </form>
    </CollapsiblePanel>
  );
}

import { useState } from "react";
import { createTransaction } from "../../api/transactionService";
import type { Category } from "../../types/category";
import type { People } from "../../types/people";
import type { TypeTransaction } from "../../types/transaction";

import CollapsiblePanel from "../../components/CollapsiblePanel";
import FormField from "../../components/FormField";
import Input from "../../components/Input";
import Select from "../../components/Select";
import Button from "../../components/Button";

type Props = {
  peoples: People[];
  categories: Category[];
  onSaved: () => void;
};

export default function TransactionFormPanel({
  peoples,
  categories,
  onSaved,
}: Props) {
  const [description, setDescription] = useState("");
  const [value, setValue] = useState<number>(0);
  const [type, setType] = useState<TypeTransaction>(1);
  const [peopleId, setPeopleId] = useState<number>(0);
  const [categoryId, setCategoryId] = useState<number>(0);

  const selectedPeople = peoples.find(p => p.id === peopleId);

  const isMinor = (birthDate: string) => {
    const age =
      new Date().getFullYear() - new Date(birthDate).getFullYear();
    return age < 18;
  };

  const filteredCategories = categories.filter(c => {
    if (type === 1) return c.purpose === 1 || c.purpose === 3;
    if (type === 2) return c.purpose === 2 || c.purpose === 3;
    return false;
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedPeople) {
      alert("Selecione a pessoa");
      return;
    }

    if (type === 2 && isMinor(selectedPeople.birthDate)) {
      alert("Menores não podem cadastrar receita");
      return;
    }

    await createTransaction({
      description,
      value,
      type,
      peopleId,
      categoryId,
    });

    setDescription("");
    setValue(0);
    setPeopleId(0);
    setCategoryId(0);

    onSaved();
  };

  return (
    <CollapsiblePanel title="Nova Transação" defaultOpen>
      <form onSubmit={handleSubmit}>
        <FormField label="Pessoa">
          <Select
            value={peopleId}
            onChange={e => setPeopleId(Number(e.target.value))}
          >
            <option value={0}>Selecione a pessoa</option>
            {peoples.map(p => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField label="Descrição">
          <Input
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </FormField>

        <FormField label="Valor">
          <Input
            type="number"
            step="0.01"
            value={value}
            onChange={e => setValue(Number(e.target.value))}
          />
        </FormField>

        <FormField label="Tipo">
          <Select
            value={type}
            onChange={e =>
              setType(Number(e.target.value) as TypeTransaction)
            }
          >
            <option value={1}>Despesa</option>
            <option value={2}>Receita</option>
          </Select>
        </FormField>

        <FormField label="Categoria">
          <Select
            value={categoryId}
            onChange={e => setCategoryId(Number(e.target.value))}
          >
            <option value={0}>Selecione a categoria</option>
            {filteredCategories.map(c => (
              <option key={c.id} value={c.id}>
                {c.description}
              </option>
            ))}
          </Select>
        </FormField>

        <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
          <Button type="submit">Salvar Transação</Button>
        </div>
      </form>
    </CollapsiblePanel>
  );
}

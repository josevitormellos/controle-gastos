import { useState } from "react";
import { createCategory } from "../../api/categoryService";
import type { PurposeCategory } from "../../types/category";

import CollapsiblePanel from "../../components/CollapsiblePanel";
import FormField from "../../components/FormField";
import Input from "../../components/Input";
import Select from "../../components/Select";
import Button from "../../components/Button";

type Props = {
  onSaved: () => void;
};

export default function CategoryFormPanel({ onSaved }: Props) {
  const [description, setDescription] = useState("");
  const [purpose, setPurpose] = useState<PurposeCategory>(1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await createCategory({
      description,
      purpose,
    });

    setDescription("");
    setPurpose(1);
    onSaved();
  };

  return (
    <CollapsiblePanel title="Cadastro de Categoria" defaultOpen>
      <form onSubmit={handleSubmit}>
        <FormField label="Descrição">
          <Input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </FormField>

        <FormField label="Finalidade">
          <Select
            value={purpose}
            onChange={(e) =>
              setPurpose(Number(e.target.value) as PurposeCategory)
            }
          >
            <option value={1}>Despesa</option>
            <option value={2}>Receita</option>
            <option value={3}>Ambas</option>
          </Select>
        </FormField>

        <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
          <Button type="submit">Salvar Categoria</Button>
        </div>
      </form>
    </CollapsiblePanel>
  );
}

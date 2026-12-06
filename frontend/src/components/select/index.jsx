import { SelectContainer, Label, Select, Option } from './styles';

// `value` é o id numérico da categoria; as opções vêm da API (useCategories).
export function CustomSelect({ value, onChange, categories = [] }) {
  return (
    <SelectContainer>
      <Label htmlFor="dishes">Categoria</Label>
      <Select
        id="dishes"
        value={value ?? ""}
        onChange={e => onChange(e.target.value ? Number(e.target.value) : "")}
      >
        <Option value="">Selecione...</Option>
        {categories.map(category => (
          <Option key={category.id} value={category.id}>{category.name}</Option>
        ))}
      </Select>
    </SelectContainer>
  );
}

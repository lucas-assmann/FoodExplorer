import { useRef, useState } from "react";
import { FiArrowLeft, FiUpload } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

import { api } from "../../services/api";
import { useToast } from "../../hooks/toast";
import { useCategories } from "../../hooks/useCategories";
import { getErrorMessage } from "../../utils/errors";

import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { Input } from "../../components/input";
import { Textarea } from "../../components/textArea";
import { Button } from "../../components/button";
import { CustomSelect } from "../../components/select";
import { IngredientsItem } from "../../components/ingredientsItem";

import { Container, Back, Form, Photo, Section, IngredientsTags } from "./styles";

// Junta a lista de campos faltando em português: "nome, preço e imagem".
function listFields(fields) {
  return fields.length > 1
    ? `${fields.slice(0, -1).join(", ")} e ${fields.at(-1)}`
    : fields[0];
}

export function New() {
  const navigate = useNavigate();
  const toast = useToast();
  const { categories } = useCategories();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [ingredients, setIngredients] = useState([]);
  const [newIngredient, setNewIngredient] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);
  // Trava imediata contra duplo clique: o estado `saving` só muda no próximo render.
  const submitting = useRef(false);

  function handleAddIngredient() {
    const trimmed = newIngredient.trim();
    if (trimmed && !ingredients.includes(trimmed)) {
      setIngredients([...ingredients, trimmed]);
      setNewIngredient("");
    }
  }

  function handleRemoveIngredient(ingredientToRemove) {
    setIngredients(ingredients.filter(ing => ing !== ingredientToRemove));
  }

  function handleFileChange(event) {
    setImageFile(event.target.files[0] ?? null);
  }

  async function handleCreate(event) {
    event?.preventDefault();

    if (submitting.current) return;

    const missing = [
      !imageFile && "imagem",
      !name.trim() && "nome",
      !category && "categoria",
      ingredients.length === 0 && "ingredientes",
      !price && "preço",
    ].filter(Boolean);

    if (missing.length > 0) {
      return toast.error(`Preencha: ${listFields(missing)}.`);
    }

    submitting.current = true;
    setSaving(true);

    try {
      const formData = new FormData();

      formData.append("photo", imageFile);
      formData.append("name", name);
      formData.append("price", price);
      formData.append("description", description);
      formData.append("category_id", category);
      ingredients.forEach(ingredient => formData.append("ingredients[]", ingredient));

      const response = await api.post("/dishes", formData);

      toast.success("Prato criado!");
      navigate(`/dishes/${response.data.id}`);
    } catch (error) {
      toast.error(getErrorMessage(error, "Não foi possível criar o prato."));
      submitting.current = false;
      setSaving(false);
    }
  }

  return (
    <Container>
      <Header />
      <Back onClick={() => navigate(-1)}>
        <FiArrowLeft size={24} style={{ marginRight: 8 }} />
        voltar
      </Back>

      <Form onSubmit={handleCreate} noValidate>
        <h1>Novo prato</h1>

        <div className="line-one">
          <Photo>
            <label htmlFor="file" className="UploadImage" style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
              <FiUpload size={20} />
              {imageFile ? imageFile.name : "Selecione imagem"}
            </label>

            <Input
              id="file"
              type="file"
              onChange={handleFileChange}
              style={{ display: "none" }}
              accept="image/jpeg,image/png,image/webp"
            />
          </Photo>

          <Input
            type="text"
            placeholder="Ex.: Salada Ceasar"
            label="Nome"
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <CustomSelect
            value={category}
            onChange={setCategory}
            categories={categories}
          />
        </div>

        <div className="line-two">
          <Section>
            <label htmlFor="ingredients">Ingredientes</label>
            <IngredientsTags>
              {ingredients.map(ingredient => (
                <IngredientsItem
                  key={ingredient}
                  value={ingredient}
                  onRemove={() => handleRemoveIngredient(ingredient)}
                />
              ))}

              <IngredientsItem
                isNew
                id="ingredients"
                placeholder="Adicionar"
                value={newIngredient}
                onChange={e => setNewIngredient(e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddIngredient();
                  }
                }}
                onClick={handleAddIngredient}
              />
            </IngredientsTags>
          </Section>

          <Input
            type="number"
            id="price"
            placeholder="R$ 00,00"
            label="Preço"
            min="0"
            step="0.01"
            value={price}
            onChange={e => setPrice(e.target.value)}
          />
        </div>

        <Textarea
          placeholder="Fale brevemente sobre o prato, seus ingredientes e composição"
          label="Descrição"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <div id="conclusion-button">
          <Button type="submit" title="Criar prato" loading={saving} className="button-add" />
        </div>
      </Form>

      <Footer />
    </Container>
  );
}

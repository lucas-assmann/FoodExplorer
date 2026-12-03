import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiUpload } from "react-icons/fi";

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
import { StatusMessage } from "../../components/statusMessage";

import { Container, Back, Form, Photo, Section, IngredientsTags } from "./styles";

export function Update() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { categories } = useCategories();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [ingredients, setIngredients] = useState([]);
  const [newIngredient, setNewIngredient] = useState("");
  const [photoFile, setPhotoFile] = useState(null);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [saving, setSaving] = useState(false);
  // Trava imediata contra duplo clique: o estado `saving` só muda no próximo render.
  const submitting = useRef(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let ignore = false;

    api.get(`/dishes/${id}`)
      .then(({ data: dish }) => {
        if (ignore) return;
        setName(dish.name);
        setPrice(String(dish.price));
        setDescription(dish.description ?? "");
        setCategory(dish.category_id);
        setIngredients(dish.ingredients.map(ing => ing.name));
      })
      .catch(err => {
        if (ignore) return;
        setLoadError(err.response?.status === 404
          ? "Prato não encontrado."
          : getErrorMessage(err, "Não foi possível carregar o prato."));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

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

  function handlePhotoChange(event) {
    setPhotoFile(event.target.files[0] ?? null);
  }

  async function handleDelete() {
    // O window.confirm vira um modal na Fase 4 (visual).
    if (!window.confirm("Tem certeza que deseja excluir este prato?")) return;

    setDeleting(true);

    try {
      await api.delete(`/dishes/${id}`);
      toast.success("Prato excluído.");
      navigate("/");
    } catch (error) {
      toast.error(getErrorMessage(error, "Não foi possível excluir o prato."));
      setDeleting(false);
    }
  }

  async function handleUpdate(event) {
    event?.preventDefault();

    if (submitting.current) return;

    if (!name.trim() || !price || !category || ingredients.length === 0) {
      return toast.error("Preencha nome, categoria, ingredientes e preço.");
    }

    submitting.current = true;
    setSaving(true);

    try {
      await api.put(`/dishes/${id}`, {
        name,
        price,
        description,
        category_id: category,
        ingredients,
      });

      if (photoFile) {
        const formData = new FormData();
        formData.append("photo", photoFile);
        await api.patch(`/dishes/photo/${id}`, formData);
      }

      toast.success("Prato atualizado!");
      navigate(`/dishes/${id}`);
    } catch (error) {
      toast.error(getErrorMessage(error, "Não foi possível atualizar o prato."));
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

      {loading && <StatusMessage role="status">Carregando...</StatusMessage>}

      {!loading && loadError && <StatusMessage role="alert">{loadError}</StatusMessage>}

      {!loading && !loadError && (
        <Form onSubmit={handleUpdate} noValidate>
          <h1>Editar prato</h1>

          <div className="line-one">
            <Photo>
              <label htmlFor="photo-upload" className="label-file">
                Imagem do prato
              </label>
              <div>
                <label htmlFor="photo-upload" className="UploadImage">
                  <FiUpload size={20} />
                  {photoFile ? photoFile.name : "Selecione imagem"}
                </label>
                <input
                  id="photo-upload"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handlePhotoChange}
                  style={{ display: "none" }}
                />
              </div>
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
            <Button title="Excluir prato" onClick={handleDelete} loading={deleting} disabled={saving} className="delete" />
            <Button type="submit" title="Salvar alterações" loading={saving} disabled={deleting} className="save" />
          </div>
        </Form>
      )}

      <Footer />
    </Container>
  );
}

import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { api } from "../../services/api";
import { useToast } from "../../hooks/toast";
import { useCategories } from "../../hooks/useCategories";
import { getErrorMessage } from "../../utils/errors";
import { photoUrl } from "../../utils/format";

import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { PageContainer } from "../../components/pageContainer";
import { BackButton } from "../../components/backButton";
import { PhotoField } from "../../components/photoField";
import { Input } from "../../components/input";
import { Textarea } from "../../components/textArea";
import { Button } from "../../components/button";
import { CustomSelect } from "../../components/select";
import { IngredientsItem } from "../../components/ingredientsItem";
import { StatusMessage } from "../../components/statusMessage";
import { ConfirmDialog } from "../../components/confirmDialog";

import { Container, Form, Section, IngredientsTags } from "./styles";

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
  const [currentPhoto, setCurrentPhoto] = useState(null);
  const [photoFile, setPhotoFile] = useState(null);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [saving, setSaving] = useState(false);
  // Trava imediata contra duplo clique: o estado `saving` só muda no próximo render.
  const submitting = useRef(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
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
        setCurrentPhoto(dish.photo);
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

  const closeConfirm = useCallback(() => {
    if (!deleting) setConfirmOpen(false);
  }, [deleting]);

  async function handleDelete() {
    setDeleting(true);

    try {
      await api.delete(`/dishes/${id}`);
      toast.success("Prato excluído.");
      navigate("/");
    } catch (error) {
      toast.error(getErrorMessage(error, "Não foi possível excluir o prato."));
      setDeleting(false);
      setConfirmOpen(false);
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

      <PageContainer>
        <BackButton />

        {loading && <StatusMessage role="status">Carregando...</StatusMessage>}

        {!loading && loadError && <StatusMessage role="alert">{loadError}</StatusMessage>}

        {!loading && !loadError && (
          <Form onSubmit={handleUpdate} noValidate>
            <h1>Editar prato</h1>

            <div className="line-one">
              <PhotoField
                id="photo"
                file={photoFile}
                currentUrl={currentPhoto ? photoUrl(currentPhoto) : null}
                onChange={setPhotoFile}
              />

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

            <div className="actions">
              <Button
                title="Excluir prato"
                className="secondary"
                onClick={() => setConfirmOpen(true)}
                disabled={saving}
              />
              <Button type="submit" title="Salvar alterações" loading={saving} />
            </div>
          </Form>
        )}
      </PageContainer>

      <ConfirmDialog
        open={confirmOpen}
        title="Excluir prato?"
        message={`"${name}" vai sair do cardápio e não dá para desfazer.`}
        confirmLabel="Excluir"
        onConfirm={handleDelete}
        onCancel={closeConfirm}
        loading={deleting}
      />

      <Footer />
    </Container>
  );
}

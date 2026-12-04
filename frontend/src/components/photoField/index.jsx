import { useEffect, useState } from "react";
import { FiUpload } from "react-icons/fi";
import styled from "styled-components";

const Field = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;

  > span {
    margin-bottom: 8px;
    color: ${({ theme }) => theme.COLORS.LIGHT_400};
    font-family: "Roboto", sans-serif;
    font-size: 16px;
  }

  label {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 48px;
    padding: 0 14px;

    background-color: ${({ theme }) => theme.COLORS.DARK_800};
    border-radius: 8px;
    color: ${({ theme }) => theme.COLORS.LIGHT_100};
    font-family: "Poppins", sans-serif;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
  }

  label:focus-within {
    outline: 2px solid ${({ theme }) => theme.COLORS.CAKE_200};
  }

  label svg {
    width: 22px;
    height: 22px;
    flex-shrink: 0;
  }

  img {
    width: 32px;
    height: 32px;
    flex-shrink: 0;
    border-radius: 50%;
    object-fit: cover;
  }

  .name {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
  }
`;

// Campo de imagem do prato com prévia: o arquivo escolhido ou a foto atual.
export function PhotoField({ id, file, currentUrl, onChange }) {
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  const preview = previewUrl ?? currentUrl;

  return (
    <Field>
      <span>Imagem do prato</span>
      <label htmlFor={id}>
        {preview ? <img src={preview} alt="" /> : <FiUpload aria-hidden="true" />}
        <span className="name">{file ? file.name : currentUrl ? "Trocar imagem" : "Selecione imagem"}</span>
        <input
          id={id}
          type="file"
          aria-label="Imagem do prato"
          accept="image/jpeg,image/png,image/webp"
          onChange={event => onChange(event.target.files[0] ?? null)}
        />
      </label>
    </Field>
  );
}

import { useEffect, useId, useRef, useState } from "react";
import { FiLogOut, FiUser } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../hooks/auth";
import { USER_ROLE } from "../../utils/roles";
import { Wrapper, Trigger, Dropdown } from "./styles";

// Ícone da conta no cabeçalho: abre "Meu perfil" (só clientes) e "Sair".
// Fecha com Esc, com clique fora e ao escolher uma opção.
export function AccountMenu() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const triggerRef = useRef(null);
  const menuId = useId();
  const isAdmin = user.role === USER_ROLE.ADMIN;

  useEffect(() => {
    if (!open) return;

    function handlePointer(event) {
      if (!wrapperRef.current?.contains(event.target)) setOpen(false);
    }

    function handleKey(event) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointer);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("pointerdown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  function goToProfile() {
    setOpen(false);
    navigate("/profile");
  }

  function handleSignOut() {
    setOpen(false);
    navigate("/");
    signOut();
  }

  return (
    <Wrapper ref={wrapperRef}>
      <Trigger
        ref={triggerRef}
        type="button"
        aria-label="Minha conta"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen(current => !current)}
      >
        <FiUser />
      </Trigger>

      {open && (
        <Dropdown id={menuId} role="menu" aria-label="Minha conta">
          <div className="who" role="presentation">
            <strong>{user.name}</strong>
          </div>
          {!isAdmin && (
            <button type="button" role="menuitem" onClick={goToProfile}>
              <FiUser aria-hidden="true" /> Meu perfil
            </button>
          )}
          <button type="button" role="menuitem" className="sign-out" onClick={handleSignOut}>
            <FiLogOut aria-hidden="true" /> Sair
          </button>
        </Dropdown>
      )}
    </Wrapper>
  );
}

import { CiMenuBurger, CiReceipt } from "react-icons/ci";
import { MdHexagon } from "react-icons/md";
import { useMediaQuery } from "react-responsive";
import { FiLogOut, FiSearch } from "react-icons/fi";
import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";

import { DesktopContainer, MobileContainer, Logo, IconButton, Search, Links } from "./styles";
import { Button } from "../button";
import { SearchResults } from "../searchResults";
import { useAuth } from "../../hooks/auth";
import { useCart } from "../../hooks/cart";
import { useDishSearch } from "../../hooks/useDishSearch";
import { USER_ROLE } from "../../utils/roles";

function HeaderLogo({ isAdmin }) {
  const navigate = useNavigate();

  return (
    <Logo type="button" onClick={() => navigate("/")} aria-label="Food Explorer, ir para o início">
      <span className="name"><MdHexagon aria-hidden="true" />food explorer</span>
      {isAdmin && <span className="admin">admin</span>}
    </Logo>
  );
}

function MobileHeader() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { count } = useCart();
  const isAdmin = user.role === USER_ROLE.ADMIN;

  return (
    <MobileContainer>
      <IconButton type="button" onClick={() => navigate("/menu")} aria-label="Abrir menu">
        <CiMenuBurger />
      </IconButton>

      <HeaderLogo isAdmin={isAdmin} />

      {isAdmin ? (
        <span className="spacer" />
      ) : (
        <IconButton
          type="button"
          className="receipt"
          onClick={() => navigate("/cart")}
          aria-label={`Meu pedido, ${count} ${count === 1 ? "item" : "itens"}`}
        >
          <CiReceipt />
          <span className="badge">{count}</span>
        </IconButton>
      )}
    </MobileContainer>
  );
}

function DesktopHeader() {
  const { user, signOut } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();
  const isAdmin = user.role === USER_ROLE.ADMIN;

  const [search, setSearch] = useState("");
  const { results: dishes, searched } = useDishSearch(search);

  function handleSignOut() {
    navigate("/");
    signOut();
  }

  function handleSelect(dishId) {
    setSearch("");
    navigate(`/dishes/${dishId}`);
  }

  return (
    <DesktopContainer>
      <div className="inner">
        <HeaderLogo isAdmin={isAdmin} />

        <Search>
          <FiSearch aria-hidden="true" />
          <input
            type="search"
            placeholder="Busque por pratos ou ingredientes"
            aria-label="Buscar pratos ou ingredientes"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {searched && <SearchResults dishes={dishes} onSelect={handleSelect} />}
        </Search>

        {/* O NavLink marca a página atual com aria-current="page". */}
        <Links aria-label="Seções">
          <NavLink to="/" end>Cardápio</NavLink>
          {isAdmin ? (
            <NavLink to="/orders">Pedidos</NavLink>
          ) : (
            <>
              <NavLink to="/favorites">Favoritos</NavLink>
              <NavLink to="/orders">Histórico</NavLink>
            </>
          )}
        </Links>

        <div className="action">
          {isAdmin ? (
            <Button title="Novo prato" onClick={() => navigate("/new")} />
          ) : (
            <Button title={`Pedidos (${count})`} icon={CiReceipt} onClick={() => navigate("/cart")} />
          )}
        </div>

        <IconButton type="button" onClick={handleSignOut} aria-label="Sair">
          <FiLogOut />
        </IconButton>
      </div>
    </DesktopContainer>
  );
}

export function Header() {
  const isDesktop = useMediaQuery({ minWidth: 1024 });

  return isDesktop ? <DesktopHeader /> : <MobileHeader />;
}

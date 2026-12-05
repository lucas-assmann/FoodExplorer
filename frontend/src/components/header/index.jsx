import { CiMenuBurger, CiReceipt } from "react-icons/ci";
import { MdHexagon } from "react-icons/md";
import { useMediaQuery } from "react-responsive";
import { NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";

import { DesktopContainer, MobileContainer, Logo, IconButton, Links } from "./styles";
import { Button } from "../button";
import { SearchBox } from "../searchBox";
import { AccountMenu } from "../accountMenu";
import { useAuth } from "../../hooks/auth";
import { useCart } from "../../hooks/cart";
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
  const { count, open } = useCart();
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
          onClick={open}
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
  const { user } = useAuth();
  const { count, open } = useCart();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const isAdmin = user.role === USER_ROLE.ADMIN;

  return (
    <DesktopContainer>
      <div className="inner">
        <HeaderLogo isAdmin={isAdmin} />

        {/* Na página de resultados, a busca já vem com o termo. */}
        <SearchBox initialTerm={pathname === "/search" ? params.get("q") ?? "" : ""} />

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
            <Button title={`Pedidos (${count})`} icon={CiReceipt} onClick={open} />
          )}
        </div>

        <AccountMenu />
      </div>
    </DesktopContainer>
  );
}

export function Header() {
  const isDesktop = useMediaQuery({ minWidth: 1024 });

  return isDesktop ? <DesktopHeader /> : <MobileHeader />;
}

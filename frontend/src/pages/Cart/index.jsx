import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiTrash2 } from "react-icons/fi";

import { api } from "../../services/api";
import { useCart } from "../../hooks/cart";
import { useToast } from "../../hooks/toast";
import { formatPrice, photoUrl } from "../../utils/format";
import { getErrorMessage } from "../../utils/errors";

import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { Button } from "../../components/button";
import { BackButton } from "../../components/backButton";
import { PageContainer } from "../../components/pageContainer";
import { StatusMessage } from "../../components/statusMessage";
import { QuantityControl } from "../../components/quantityControl";
import { MAX_QUANTITY } from "../../providers/CartProvider";

import { Container, Title, List, Item, Summary } from "./styles";

export function Cart() {
  const { items, total, setQuantity, remove, clear } = useCart();
  const toast = useToast();
  const navigate = useNavigate();

  const [sending, setSending] = useState(false);
  // Trava contra duplo clique: o estado só muda no próximo render.
  const sendingRef = useRef(false);

  async function handleCheckout() {
    if (sendingRef.current) return;
    sendingRef.current = true;
    setSending(true);

    try {
      await api.post("/orders", {
        items: items.map(({ dish_id, quantity }) => ({ dish_id, quantity })),
      });
      clear();
      toast.success("Pedido enviado! Acompanhe o status no histórico.");
      navigate("/orders");
    } catch (error) {
      toast.error(getErrorMessage(error, "Não foi possível enviar o pedido. Tente de novo."));
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  }

  return (
    <Container>
      <Header />
      <PageContainer>
        <BackButton />
        <Title>Meu pedido</Title>

        {items.length === 0 ? (
          <StatusMessage>
            Seu carrinho está vazio.
            <Link to="/">Ver o cardápio</Link>
          </StatusMessage>
        ) : (
          <>
            <List>
              {items.map(item => (
                <Item key={item.dish_id}>
                  <img src={photoUrl(item.photo)} alt="" />
                  <div className="info">
                    <Link to={`/dishes/${item.dish_id}`}>{item.name}</Link>
                    <span className="price">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                  <div className="quantity">
                    <QuantityControl
                      quantity={item.quantity}
                      onIncrease={() => setQuantity(item.dish_id, Math.min(MAX_QUANTITY, item.quantity + 1))}
                      onDecrease={() => setQuantity(item.dish_id, item.quantity - 1)}
                    />
                  </div>
                  <button
                    type="button"
                    className="remove"
                    onClick={() => remove(item.dish_id)}
                    aria-label={`Remover ${item.name} do pedido`}
                  >
                    <FiTrash2 />
                  </button>
                </Item>
              ))}
            </List>

            <Summary>
              <p>Total: <strong>{formatPrice(total)}</strong></p>
              <Button title="Finalizar pedido" onClick={handleCheckout} loading={sending} />
            </Summary>
          </>
        )}
      </PageContainer>
      <Footer />
    </Container>
  );
}

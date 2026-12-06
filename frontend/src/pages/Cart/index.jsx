import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiTrash2 } from "react-icons/fi";

import { api } from "../../services/api";
import { useCart } from "../../hooks/cart";
import { useToast } from "../../hooks/toast";
import { formatPrice, photoUrl } from "../../utils/format";
import { getErrorMessage } from "../../utils/errors";
import { describeCartChanges } from "../../utils/cartChanges";

import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { Button } from "../../components/button";
import { BackButton } from "../../components/backButton";
import { PageContainer } from "../../components/pageContainer";
import { StatusMessage } from "../../components/statusMessage";
import { QuantityControl } from "../../components/quantityControl";
import { MAX_QUANTITY } from "../../providers/CartProvider";

import { Payment } from "./Payment";
import { Container, Columns, Title, Notice, List, Item, Summary } from "./styles";
import { Approved } from "./Approved";
import { Delivery } from "./Delivery";

// Tempo do "Processando o pagamento…", só para a simulação parecer um pagamento.
const SIMULATED_PAYMENT_MS = 1200;

export function Cart() {
  const { items, total, setQuantity, remove, clear, sync } = useCart();
  const toast = useToast();

  // No celular, uma etapa por vez: o pedido e depois o pagamento.
  const [step, setStep] = useState("order");
  const [paying, setPaying] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  // Trava contra duplo clique: o estado só muda no próximo render.
  const payingRef = useRef(false);

  // Avisos de pratos que saíram do cardápio ou mudaram de preço.
  const [changes, setChanges] = useState([]);

  // Perfil com o endereço de entrega (null enquanto carrega).
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    let ignore = false;

    api.get("/users/me")
      .then(({ data }) => {
        if (!ignore) setProfile(data);
      })
      .catch(err => {
        if (!ignore) toast.error(getErrorMessage(err, "Não foi possível carregar o endereço de entrega."));
      });

    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Confere o carrinho com o back. Devolve true se algo mudou.
  async function refreshCart() {
    const messages = describeCartChanges(await sync());
    setChanges(messages);
    return messages.length > 0;
  }

  useEffect(() => {
    // Sem a cotação, o carrinho continua com os dados guardados.
    refreshCart().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handlePay() {
    if (payingRef.current) return;

    if (!profile?.address) {
      toast.error("Salve o endereço de entrega antes de pagar.");
      return;
    }

    payingRef.current = true;
    setPaying(true);

    try {
      // Preço ou cardápio mudou desde que a página abriu: o cliente confere antes.
      if (await refreshCart()) {
        setStep("order");
        toast.error("Seu pedido mudou. Confira o total antes de pagar.");
        return;
      }

      await new Promise(resolve => setTimeout(resolve, SIMULATED_PAYMENT_MS));

      const { data } = await api.post("/orders", {
        items: items.map(({ dish_id, quantity }) => ({ dish_id, quantity })),
      });

      // O pedido não guarda foto: leva as do carrinho para o comprovante.
      const photos = Object.fromEntries(items.map(item => [item.dish_id, item.photo]));
      clear();
      setPlacedOrder({ ...data, photos });
    } catch (error) {
      toast.error(getErrorMessage(error, "Não foi possível enviar o pedido. Tente de novo."));
    } finally {
      payingRef.current = false;
      setPaying(false);
    }
  }

  function renderContent() {
    if (placedOrder) {
      return (
        <Approved order={placedOrder} photos={placedOrder.photos} />
      );
    }

    if (items.length === 0) {
      return (
        <>
          <Title>Meu pedido</Title>
          <StatusMessage>
            Seu carrinho está vazio.
            <Link to="/">Ver o cardápio</Link>
          </StatusMessage>
        </>
      );
    }

    return (
      <Columns $step={step}>
        <section className="order" aria-labelledby="order-title">
          <Title id="order-title">Meu pedido</Title>

          {changes.length > 0 && (
            <Notice role="status">
              {changes.map(message => <p key={message}>{message}</p>)}
            </Notice>
          )}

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
                  disabled={paying}
                >
                  <FiTrash2 />
                </button>
              </Item>
            ))}
          </List>

          <Summary>
            <p>Total: <strong>{formatPrice(total)}</strong></p>
            <Button title="Avançar" className="next" onClick={() => setStep("payment")} />
          </Summary>
        </section>

        <section className="payment" aria-labelledby="payment-title">
          <Title id="payment-title">Pagamento</Title>
          {profile && <Delivery profile={profile} onSaved={setProfile} disabled={paying} />}
          <Payment total={total} paying={paying} onPay={handlePay} />
          <button type="button" className="back-to-order" onClick={() => setStep("order")} disabled={paying}>
            Voltar ao pedido
          </button>
        </section>
      </Columns>
    );
  }

  return (
    <Container>
      <Header />
      <PageContainer>
        <BackButton />
        {renderContent()}
      </PageContainer>
      <Footer />
    </Container>
  );
}

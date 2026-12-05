import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { api } from "../../services/api";
import { useAuth } from "../../hooks/auth";
import { useToast } from "../../hooks/toast";
import { USER_ROLE } from "../../utils/roles";
import { formatDateTime, formatPrice } from "../../utils/format";
import { ORDER_STATUS, orderCode, statusLabel } from "../../utils/orders";
import { getErrorMessage } from "../../utils/errors";
import { formatPhone } from "../../utils/profile";

import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { BackButton } from "../../components/backButton";
import { PageContainer } from "../../components/pageContainer";
import { StatusMessage } from "../../components/statusMessage";

import { Container, Title, List, OrderCard, Status, StatusSelect } from "./styles";

// Histórico do cliente ou, para o admin, todos os pedidos com troca de status.
export function Orders() {
  const { user } = useAuth();
  const toast = useToast();
  const isAdmin = user.role === USER_ROLE.ADMIN;

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    let ignore = false;

    api.get("/orders")
      .then(response => {
        if (!ignore) setOrders(response.data);
      })
      .catch(err => {
        if (!ignore) setError(getErrorMessage(err, "Não foi possível carregar os pedidos."));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  async function handleStatusChange(order, status) {
    setUpdatingId(order.id);

    try {
      const response = await api.patch(`/orders/${order.id}/status`, { status });
      setOrders(current => current.map(item => item.id === order.id ? response.data : item));
      toast.success(`Pedido ${orderCode(order.id)}: ${statusLabel(status)}.`);
    } catch (err) {
      toast.error(getErrorMessage(err, "Não foi possível mudar o status."));
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <Container>
      <Header />
      <PageContainer>
        <BackButton />
        <Title>{isAdmin ? "Pedidos" : "Histórico de pedidos"}</Title>

        {loading && <StatusMessage role="status">Carregando...</StatusMessage>}

        {!loading && error && <StatusMessage role="alert">{error}</StatusMessage>}

        {!loading && !error && orders.length === 0 && (
          <StatusMessage>
            {isAdmin ? "Nenhum pedido ainda." : "Você ainda não fez pedidos."}
            {!isAdmin && <Link to="/">Ver o cardápio</Link>}
          </StatusMessage>
        )}

        {!loading && !error && orders.length > 0 && (
          <List>
            {orders.map(order => (
              <OrderCard key={order.id}>
                <div className="top">
                  <strong className="code">{orderCode(order.id)}</strong>
                  {isAdmin ? (
                    <StatusSelect
                      $status={order.status}
                      value={order.status}
                      disabled={updatingId === order.id}
                      onChange={e => handleStatusChange(order, e.target.value)}
                      aria-label={`Status do pedido ${orderCode(order.id)}`}
                    >
                      {ORDER_STATUS.map(status => (
                        <option key={status.value} value={status.value}>{status.label}</option>
                      ))}
                    </StatusSelect>
                  ) : (
                    <Status $status={order.status}>{statusLabel(order.status)}</Status>
                  )}
                  <time dateTime={order.created_at}>{formatDateTime(order.created_at)}</time>
                </div>

                {isAdmin && (
                  <p className="customer">
                    {order.user_name}
                    {order.delivery_phone && <span> · {formatPhone(order.delivery_phone)}</span>}
                  </p>
                )}

                {order.delivery_address && (
                  <p className="address">Entrega: {order.delivery_address}</p>
                )}

                <p className="items">
                  {order.items.map(item => `${item.quantity} × ${item.name}`).join(", ")}
                </p>

                <p className="total">Total: <strong>{formatPrice(order.total)}</strong></p>
              </OrderCard>
            ))}
          </List>
        )}
      </PageContainer>
      <Footer />
    </Container>
  );
}

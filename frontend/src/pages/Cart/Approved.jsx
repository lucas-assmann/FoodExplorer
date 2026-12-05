import { Link, useNavigate } from "react-router-dom";

import { Button } from "../../components/button";
import { formatDateTime, formatPrice, photoUrl } from "../../utils/format";
import { ORDER_STATUS, orderCode } from "../../utils/orders";
import { formatPhone } from "../../utils/profile";
import { Receipt } from "./approvedStyles";

// Comprovante mostrado depois do pagamento simulado.
// `photos` vem do carrinho (dish_id → foto), porque o pedido não guarda foto.
export function Approved({ order, photos = {} }) {
  const navigate = useNavigate();
  const current = ORDER_STATUS.findIndex(status => status.value === order.status);

  return (
    <Receipt role="status">
      <svg className="seal" viewBox="0 0 64 64" aria-hidden="true">
        <circle className="ring" cx="32" cy="32" r="29" />
        <path className="check" d="M20 33 l8 8 l16 -18" />
      </svg>

      <h1>Pagamento aprovado!</h1>
      <p className="lead">Seu pedido foi enviado para a cozinha.</p>

      <div className="meta">
        <span>Pedido <strong>{orderCode(order.id)}</strong></span>
        <time dateTime={order.created_at}>{formatDateTime(order.created_at)}</time>
      </div>

      <ol className="steps" aria-label="Andamento do pedido">
        {ORDER_STATUS.map((status, index) => (
          <li
            key={status.value}
            className={index <= current ? "done" : undefined}
            aria-current={index === current ? "step" : undefined}
          >
            {status.label}
          </li>
        ))}
      </ol>

      <ul className="items">
        {order.items.map(item => (
          <li key={item.id}>
            {photos[item.dish_id] ? (
              <img src={photoUrl(photos[item.dish_id])} alt="" />
            ) : (
              <span className="no-photo" />
            )}
            <span className="name">
              {item.quantity} × {item.name}
            </span>
            <span className="price">{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>

      <p className="total">
        <span>Total</span>
        <strong>{formatPrice(order.total)}</strong>
      </p>

      {order.delivery_address && (
        <div className="delivery">
          <span>Entregar em</span>
          <p>{order.delivery_address}</p>
          {order.delivery_phone && <p className="phone">{formatPhone(order.delivery_phone)}</p>}
        </div>
      )}

      <div className="actions">
        <Button title="Acompanhar o pedido" onClick={() => navigate("/orders")} />
        <Link to="/" className="secondary">Voltar ao cardápio</Link>
      </div>
    </Receipt>
  );
}

import { useState } from "react";
import { FiCreditCard } from "react-icons/fi";
import { FaPix } from "react-icons/fa6";

import { Button } from "../../components/button";
import { Input } from "../../components/input";
import { formatPrice } from "../../utils/format";

import { PaymentPanel, Tabs, PixCode } from "./paymentStyles";

const onlyDigits = (value, max) => value.replace(/\D/g, "").slice(0, max);

const formatCardNumber = value => onlyDigits(value, 16).replace(/(\d{4})(?=\d)/g, "$1 ");

function formatExpiry(value) {
  const digits = onlyDigits(value, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

// Só o formato: o pagamento é simulado e nada é enviado.
function validateCard({ number, expiry, cvc }, today = new Date()) {
  if (onlyDigits(number, 16).length !== 16) return "O número do cartão deve ter 16 dígitos.";

  const [, month, year] = expiry.match(/^(\d{2})\/(\d{2})$/) ?? [];
  if (!month || Number(month) < 1 || Number(month) > 12) {
    return "Validade inválida. Use o formato MM/AA.";
  }

  const expiresAt = new Date(2000 + Number(year), Number(month)); // primeiro dia do mês seguinte
  if (expiresAt <= today) return "Este cartão está vencido.";

  if (onlyDigits(cvc, 3).length !== 3) return "O CVC deve ter 3 dígitos.";

  return null;
}

function testCard() {
  const year = String((new Date().getFullYear() + 2) % 100).padStart(2, "0");
  return { number: "4242 4242 4242 4242", expiry: `12/${year}`, cvc: "123" };
}

// QR Code ilustrativo: três marcadores nos cantos e módulos pseudoaleatórios.
// Não é um código PIX de verdade.
const PIX_SIZE = 25;
const PIX_MODULES = (() => {
  let seed = 7;
  const random = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const inFinder = (x, y) =>
    [[0, 0], [PIX_SIZE - 7, 0], [0, PIX_SIZE - 7]].some(([fx, fy]) =>
      x >= fx - 1 && x <= fx + 7 && y >= fy - 1 && y <= fy + 7);
  const modules = [];

  for (let y = 0; y < PIX_SIZE; y++) {
    for (let x = 0; x < PIX_SIZE; x++) {
      if (!inFinder(x, y) && random() > 0.5) modules.push([x, y]);
    }
  }

  return modules;
})();

function PixIllustration() {
  const finders = [[0, 0], [PIX_SIZE - 7, 0], [0, PIX_SIZE - 7]];

  return (
    <PixCode viewBox={`-2 -2 ${PIX_SIZE + 4} ${PIX_SIZE + 4}`} aria-hidden="true">
      <rect x="-2" y="-2" width={PIX_SIZE + 4} height={PIX_SIZE + 4} fill="#fff" />
      {finders.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="7" height="7" />
          <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
          <rect x={x + 2} y={y + 2} width="3" height="3" />
        </g>
      ))}
      {PIX_MODULES.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />)}
    </PixCode>
  );
}

// Pagamento simulado, como na tela do desafio original. Nenhum valor é
// cobrado e os dados do cartão ficam só neste componente: o pedido enviado
// ao back tem apenas os pratos e as quantidades.
export function Payment({ total, paying, onPay }) {
  const [method, setMethod] = useState("pix");
  const [card, setCard] = useState({ number: "", expiry: "", cvc: "" });
  const [error, setError] = useState(null);

  function handleCardSubmit(event) {
    event.preventDefault();

    const message = validateCard(card);
    setError(message);

    if (!message) onPay();
  }

  function selectMethod(value) {
    setMethod(value);
    setError(null);
  }

  return (
    <PaymentPanel>
      <Tabs role="tablist" aria-label="Forma de pagamento">
        <button
          type="button"
          role="tab"
          id="tab-pix"
          aria-selected={method === "pix"}
          aria-controls="panel-payment"
          onClick={() => selectMethod("pix")}
        >
          <FaPix aria-hidden="true" /> PIX
        </button>
        <button
          type="button"
          role="tab"
          id="tab-credit"
          aria-selected={method === "credit"}
          aria-controls="panel-payment"
          onClick={() => selectMethod("credit")}
        >
          <FiCreditCard aria-hidden="true" /> Crédito
        </button>
      </Tabs>

      <div
        className="content"
        role="tabpanel"
        id="panel-payment"
        aria-labelledby={method === "pix" ? "tab-pix" : "tab-credit"}
      >
        <p className="simulation">
          Pagamento simulado: nada é cobrado, e os dados do cartão não saem do seu navegador.
        </p>

        {paying ? (
          <p className="processing" role="status">Processando o pagamento…</p>
        ) : method === "pix" ? (
          <div className="pix">
            <PixIllustration />
            <p>QR Code ilustrativo. Toque no botão para simular o PIX.</p>
            <Button title={`Pagar ${formatPrice(total)} com PIX`} onClick={onPay} />
          </div>
        ) : (
          <form className="credit" onSubmit={handleCardSubmit} noValidate>
            <Input
              label="Número do cartão"
              placeholder="0000 0000 0000 0000"
              inputMode="numeric"
              autoComplete="off"
              value={card.number}
              onChange={e => setCard({ ...card, number: formatCardNumber(e.target.value) })}
            />
            <div className="row">
              <Input
                label="Validade"
                placeholder="MM/AA"
                inputMode="numeric"
                autoComplete="off"
                value={card.expiry}
                onChange={e => setCard({ ...card, expiry: formatExpiry(e.target.value) })}
              />
              <Input
                label="CVC"
                placeholder="000"
                inputMode="numeric"
                autoComplete="off"
                value={card.cvc}
                onChange={e => setCard({ ...card, cvc: onlyDigits(e.target.value, 3) })}
              />
            </div>

            <button type="button" className="test-card" onClick={() => { setCard(testCard()); setError(null); }}>
              Usar o cartão de teste
            </button>

            {error && <p className="error" role="alert">{error}</p>}

            <Button type="submit" title={`Pagar ${formatPrice(total)}`} />
          </form>
        )}
      </div>
    </PaymentPanel>
  );
}

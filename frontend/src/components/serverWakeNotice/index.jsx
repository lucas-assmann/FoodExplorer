import { useEffect, useState } from 'react';

import { subscribeServerWake } from '../../services/api';
import { Container, Spinner } from './styles';

// Faixa no rodapé da tela enquanto alguma chamada à API está demorando (servidor acordando).
export function ServerWakeNotice() {
  const [isWaking, setIsWaking] = useState(false);

  useEffect(() => subscribeServerWake(setIsWaking), []);

  if (!isWaking) return null;

  return (
    <Container role="status">
      <Spinner aria-hidden="true" />
      <span>O servidor de demonstração está acordando. Isso pode levar até 1 minuto.</span>
    </Container>
  );
}

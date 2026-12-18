import React, { useReducer } from 'react';

// Aquí le pasamos las vidas que nos quedan y lo que ha ocurrido en
// la partida.
function reglas(vidas, accion) {
  if (accion === 'fallo')
    return Math.max(0, vidas - 1);
  if (accion === 'reiniciar') return 3;
  return vidas;
}

function Partida() {
  // Empezamos con 3 vidas. Cuando pulsemos Fallar, React llamará a
  // reglas con las vidas actuales y la acción «fallo».
  const [vidas, enviar] = useReducer(reglas, 3);
  // ¿Qué aparece cuando nos quedamos sin vidas? Como el valor es 0,
  // veremos «Fin».
  return <>
    <p>Vidas: {vidas || 'Fin'}</p>
    <button onClick={() => enviar('fallo')}>
      Fallar
    </button>
    <button onClick={() => enviar('reiniciar')}>
      Reiniciar
    </button>
  </>;
}

export default Partida;

import React, { useId } from 'react';

function Correo({ titulo }) {
  // ¿Y si pusiéramos el mismo id en los dos campos? Al pulsar la
  // segunda etiqueta podríamos acabar en el primero.
  const id = useId();
  // Utilizamos el mismo valor en el htmlFor de la etiqueta y en el
  // id de su campo.
  return <div>
    <label htmlFor={id}>{titulo}</label>
    <input id={id} type="email" />
  </div>;
}

// Pulsad primero «Correo» y después «Confirmar correo». Aunque
// reutilizamos el componente, cada campo tiene su propio
// identificador.
function Formulario() {
  return <>
    <Correo titulo="Correo" />
    <Correo titulo="Confirmar correo" />
  </>;
}

export default Formulario;

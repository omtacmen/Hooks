import React, { useRef } from 'react';

function Foco() {
  // ¿Por qué ponemos null? Porque en este momento todavía no tenemos
  // el cuadro de texto.
  const campo = useRef(null);
  function enfocar() {
    // Con focus colocamos el cursor en el campo. El ?. evita que
    // intentemos hacerlo si todavía no tenemos el elemento.
    campo.current?.focus();
  }
  // Pulsad Buscar y escribid directamente, sin hacer clic en el
  // cuadro de texto.
  return <>
    <input ref={campo} aria-label="Proyecto" />
    <button onClick={enfocar}>Buscar</button>
  </>;
}

export default Foco;

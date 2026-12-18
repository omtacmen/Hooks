import React, { useRef, useImperativeHandle } from 'react';

// Aquí tenemos dos referencias. La que recibimos del padre y la
// que utilizamos dentro de Campo para acceder al input.
function Campo({ ref }) {
  const entrada = useRef(null);
  // ¿Qué queremos que pueda hacer el padre? Seleccionar el cupón.
  // Para eso le dejamos utilizar el método seleccionar.
  useImperativeHandle(ref, () => ({
    seleccionar() {
      entrada.current.focus();
      entrada.current.select();
    }
  }), []);
  return <input ref={entrada} aria-label="Cupón"
    defaultValue="DESCUENTO20" />;
}

// Fijaos en que desde Editor llamamos a seleccionar. Es Campo
// quien se encarga de poner el foco y marcar el texto.
function Editor() {
  const campo = useRef(null);
  return <>
    <Campo ref={campo} />
    <button onClick={() => campo.current.seleccionar()}>
      Seleccionar cupón
    </button>
  </>;
}

export default Editor;

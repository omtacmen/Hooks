import React, { useState } from 'react';

function Proyectos() {
  // De entrada dejamos los proyectos ocultos. Por eso ponemos false.
  const [abierto, cambiar] = useState(false);
  // ¿Qué hacemos con !v? Si estaba abierto, lo cerramos y, si estaba
  // cerrado, lo abrimos.
  // Fijaos en que utilizamos el mismo estado para cambiar el texto
  // del botón y para mostrar u ocultar «Agenda».
  return <>
    <button aria-expanded={abierto}
      onClick={() => cambiar(v => !v)}>
      {abierto ? 'Ocultar' : 'Ver proyectos'}
    </button>
    {abierto && <p>Agenda</p>}
  </>;
}

export default Proyectos;

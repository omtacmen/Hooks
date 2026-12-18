import React, { useState, useDebugValue } from 'react';

// Aquí hemos creado nuestro propio hook para poder reutilizarlo en
// otros campos.
function useCampo() {
  const [valor, cambiar] = useState('');
  // ¿Dónde vamos a ver «Con texto» o «Vacío»? En React Developer
  // Tools, al inspeccionar el hook en desarrollo.
  useDebugValue(valor ? 'Con texto' : 'Vacío');
  return [valor, cambiar];
}

function Diagnostico() {
  // Fijaos que aquí llamamos texto y editar a lo que antes habíamos
  // llamado valor y cambiar.
  const [texto, editar] = useCampo();
  return <>
    <input aria-label="Mensaje" value={texto}
      onChange={e => editar(e.target.value)} />
    <p>Caracteres: {texto.length}</p>
  </>;
}

export default Diagnostico;

import React, { useState, useMemo } from 'react';

// Tenemos tres notas. Antes de ejecutar el ejemplo, ¿cuántos han
// aprobado?
const notas = [4, 6, 9];

function Notas() {
  const [azul, cambiar] = useState(false);
  // Con filter nos quedamos con el 6 y el 9. Con length contamos
  // cuántas notas nos han quedado.
  const total = useMemo(() => {
    return notas.filter(n => n >= 5).length;
  }, [notas]);

  // Si solo cambiamos el color, ¿para qué vamos a contar otra vez
  // los aprobados? Como notas sigue siendo el mismo array, React
  // puede reutilizar el resultado.
  return <>
    <p style={{ color: azul ? 'blue' : 'black' }}>
      Aprobados: {total}
    </p>
    <button onClick={() => cambiar(!azul)}>
      Cambiar color
    </button>
  </>;
}

export default Notas;

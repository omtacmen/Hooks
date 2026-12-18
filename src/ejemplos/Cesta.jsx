import React, { useState } from 'react';

function Cesta() {
  // Vamos a suponer que tenemos dos productos en la cesta.
  const [n, setN] = useState(2);
  // ¿Hace falta otro estado para el precio? Si cada unidad cuesta 5
  // €, con multiplicar n por 5 ya tenemos el total.
  // Al llegar a cero deshabilitamos Restar. Además, Math.max evita
  // que la cantidad sea negativa.
  return <>
    <p>Unidades: {n} · {n * 5} €</p>
    <button disabled={n === 0} onClick={() =>
      setN(x => Math.max(0, x - 1))}>
      Restar
    </button>
    <button onClick={() => setN(x => x + 1)}>
      Añadir
    </button>
  </>;
}

export default Cesta;

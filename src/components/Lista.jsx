import React, { memo } from 'react';

// Creamos los productos una sola vez. Les añadimos un número para poder distinguirlos.
const tipos = ['Zapatillas', 'Mochila', 'Camisa', 'Gorra', 'Zapatos', 'Sudadera'];
const productos = Array.from({ length: 30000 }, (_, i) =>
  tipos[i % tipos.length] + ' ' + (i + 1)
);

// Si seguimos utilizando el mismo filtro, memo nos permite ahorrarnos otra búsqueda.
export default memo(function Lista({ filtro }) {
  const termino = filtro.trim().toLowerCase();
  const resultados = productos.filter(p => p.toLowerCase().includes(termino));

  // Fijaos que contamos todos los resultados, aunque solo mostramos los seis primeros.
  return <section>
    <p>{resultados.length} resultados · Filtro «{filtro}»</p>
    <ul>{resultados.slice(0, 6).map(p => <li key={p}>{p}</li>)}</ul>
  </section>;
});

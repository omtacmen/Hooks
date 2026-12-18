import React from 'react';

export default function Menu({ ejemplos, indice, elegir }) {
  // Fijaos que con map creamos un botón por cada ejemplo.
  // Al pulsarlo le pasamos a App la posición que hemos elegido.
  return (
    <aside>
      <h2>React <span>/ Hooks</span></h2>
      <nav aria-label="Ejemplos">
        {ejemplos.map((item, i) => (
          <button key={item.name} aria-current={i === indice ? 'page' : undefined}
            onClick={() => elegir(i)}>
            <small>{String(i + 1).padStart(2, '0')}</small>
            <span>{item.name}<em>{item.hook}</em></span>
          </button>
        ))}
      </nav>
    </aside>
  );
}

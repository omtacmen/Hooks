import React, { useState } from 'react';
import Menu from './components/Menu.jsx';
import Codigo from './components/Codigo.jsx';
import Demostracion from './components/Demostracion.jsx';
import ejemplos from './data/ejemplos.js';
import './App.css';

export default function App() {
  // Empezamos por el primer ejemplo. Recordad que los arrays empiezan en 0.
  const [indice, setIndice] = useState(0);
  const ficha = ejemplos[indice];

  // ¿Por qué guardamos el índice aquí? Porque podemos cambiar de ejemplo
  // tanto desde el menú como desde los botones de la parte inferior.
  return (
    <>
      <Menu ejemplos={ejemplos} indice={indice} elegir={setIndice} />
      <main>
        <header>
          2.º DAM · Desarrollo de interfaces
          <b>{indice + 1} / {ejemplos.length}</b>
        </header>
        <h1>{ficha.title}</h1>
        <p className="meta">{ficha.hook} · Diapositiva {ficha.slide}</p>

        <div className="paneles">
          <Codigo ficha={ficha} />
          <Demostracion ficha={ficha} />
        </div>

        <footer>
          <button disabled={indice === 0} onClick={() => setIndice(indice - 1)}>
            ← Anterior
          </button>
          <button disabled={indice === ejemplos.length - 1} onClick={() => setIndice(indice + 1)}>
            Siguiente →
          </button>
        </footer>
      </main>
    </>
  );
}

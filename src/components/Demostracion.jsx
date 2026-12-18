import React, { useState } from 'react';

export default function Demostracion({ ficha }) {
  const [version, reiniciar] = useState(0);
  const Ejemplo = ficha.componente;

  // ¿Cómo volvemos a empezar? Cambiamos la key y React monta de nuevo
  // el ejemplo. Si teníamos el reloj a 5 segundos, volverá a 0.
  return (
    <div>
      <section className="tarjeta">
        <div className="barra">
          <strong>En ejecución</strong>
          <button onClick={() => reiniciar(v => v + 1)}>Reiniciar ejemplo</button>
        </div>
        <div className="demo"><Ejemplo key={version} /></div>
      </section>
      <section className="guia">
        <h3>Paso a paso</h3>
        <ol>{ficha.notes.map(n => <li key={n}>{n}</li>)}</ol>
      </section>
      <section className="reto">
        <strong>Prueba en clase</strong>
        <p>{ficha.test}</p>
      </section>
    </div>
  );
}

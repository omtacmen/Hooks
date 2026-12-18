import React, { useState } from 'react';
import lista from './Lista.jsx?raw';

export default function Codigo({ ficha }) {
  const [comentarios, mostrar] = useState(true);

  // ¿Qué hacemos si desmarcamos la casilla? Ocultamos los comentarios
  // en pantalla. El fichero original sigue teniendo todos los comentarios.
  function verCodigo(texto) {
    return texto.split('\n').map((linea, i) => {
      const nota = linea.trim().startsWith('//');
      if (nota && !comentarios) return null;
      return <span key={i} className={nota ? 'nota' : ''}>{linea + '\n'}</span>;
    });
  }

  return (
    <article>
      <div className="barra">
        <strong>{ficha.name}.jsx</strong>
        <label>
          <input type="checkbox" checked={comentarios}
            onChange={e => mostrar(e.target.checked)} /> Comentarios
        </label>
      </div>
      <pre><code>{verCodigo(ficha.codigo)}</code></pre>
      {ficha.codigo.includes('components/Lista.jsx') && (
        <details>
          <summary>Ver Lista.jsx</summary>
          <pre>{verCodigo(lista)}</pre>
        </details>
      )}
    </article>
  );
}

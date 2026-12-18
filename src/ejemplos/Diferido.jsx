import React, { useState, useDeferredValue } from 'react';
import Lista from '../components/Lista.jsx';

function Diferido() {
  // En el ejemplo anterior teníamos dos estados. Fijaos que aquí
  // solo tenemos uno.
  const [texto, escribir] = useState('');
  // Mientras seguimos escribiendo, React puede mantener el filtro
  // anterior hasta que tenga preparada la nueva lista.
  const filtro = useDeferredValue(texto);
  // ¿Cómo sabemos si la lista va por detrás? Si texto y filtro son
  // distintos, la mostramos con la mitad de opacidad.
  const opacidad = texto === filtro ? 1 : 0.5;
  return <>
    <input aria-label="Buscar" value={texto}
      onChange={e => escribir(e.target.value)} />
    <div style={{ opacity: opacidad }}>
      <Lista filtro={filtro} />
    </div>
  </>;
}

export default Diferido;

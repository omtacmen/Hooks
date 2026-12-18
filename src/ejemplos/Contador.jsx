import React, { memo, useState, useCallback } from 'react';

// Fijaos en qué recibe Boton. Solo le pasamos la función sumar.
const Boton = memo(function Boton({ sumar }) {
  return <button onClick={sumar}>Sumar</button>;
});

function Contador() {
  const [n, setN] = useState(0);
  // Como utilizamos x para obtener el valor anterior, no necesitamos
  // leer n dentro de sumar. Por eso podemos dejar el array vacío.
  const sumar = useCallback(() => {
    setN(x => x + 1);
  }, []);

  // Al pulsar, cambia el total. Como le seguimos pasando la misma
  // función al botón, memo puede evitar que se vuelva a renderizar.
  return <>
    <p>Total: {n}</p>
    <Boton sumar={sumar} />
  </>;
}

export default Contador;

import React, { useState } from 'react';

function Favoritos() {
  // Aquí guardamos el número de favoritos. De momento tenemos 0.
  const [total, setTotal] = useState(0);

  function sumar() {
    // ¿Qué vale n si tenemos 5 favoritos? Pues 5. Al sumarle uno,
    // pasamos a tener 6.
    setTotal(n => n + 1);
  }

  // Fijaos que ponemos sumar sin paréntesis. Queremos que se ejecute
  // cuando pulsemos el botón.
  return <button onClick={sumar}>
    Favoritos: {total}
  </button>;
}

export default Favoritos;

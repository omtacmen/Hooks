import React, { useState, useEffect } from 'react';

function Pestana() {
  // Aquí vamos a contar cuántas veces pulsamos Nuevo mensaje.
  const [n, setN] = useState(0);
  useEffect(() => {
    // Antes de cambiar el título de la pestaña, guardamos el que
    // teníamos.
    const anterior = document.title;
    document.title = 'Mensajes: ' + n;
    // ¿Para qué lo guardamos? Para recuperarlo al salir del ejemplo.
    // Esta limpieza también se ejecuta antes de repetir el efecto al
    // cambiar n.
    return () => { document.title = anterior };
  }, [n]);

  return <button onClick={() => setN(x => x + 1)}>
    Nuevo mensaje ({n})
  </button>;
}

export default Pestana;

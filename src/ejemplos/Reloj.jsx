import React, { useState, useEffect } from 'react';

function Reloj() {
  // Vamos a empezar a contar desde cero.
  const [seg, setSeg] = useState(0);
  useEffect(() => {
    // Aunque escribamos setInterval aquí dentro, es el navegador el
    // que llama a la función aproximadamente cada segundo.
    const id = setInterval(() => {
      setSeg(s => s + 1);
    }, 1000);
    // ¿Para qué nos hacía falta el id? Para indicarle a clearInterval
    // qué temporizador tiene que parar cuando salgamos.
    return () => clearInterval(id);
  }, []);

  return <p>Tiempo: {seg} s</p>;
}

export default Reloj;

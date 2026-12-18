import React, { useInsertionEffect } from 'react';

function Estilo() {
  // Vamos a añadir una regla CSS antes de que se ejecuten los
  // efectos de diseño. Normalmente esto lo hacen las librerías de
  // estilos.
  useInsertionEffect(() => {
    // Creamos la etiqueta style, escribimos la regla y la añadimos al
    // head de la página.
    const hoja = document.createElement('style');
    hoja.textContent =
      '.aviso { background: #ffe28a; padding: 1em }';
    document.head.append(hoja);
    // ¿Qué pasa cuando salimos del ejemplo? Quitamos la etiqueta que
    // acabamos de crear.
    return () => hoja.remove();
  }, []);
  return <p className="aviso">Entrega pendiente</p>;
}

export default Estilo;

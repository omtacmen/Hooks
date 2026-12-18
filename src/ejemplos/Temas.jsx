import React, { createContext, useContext } from 'react';

// Si no tenemos ningún proveedor por encima, ¿qué tema vamos a
// utilizar? El claro.
const Tema = createContext('claro');

function Etiqueta() {
  // Aquí consultamos el valor del proveedor más cercano que tengamos
  // por encima.
  const tema = useContext(Tema);
  return <p>Tema {tema}</p>;
}

// Fijaos que utilizamos dos veces Etiqueta. La primera queda fuera
// del proveedor y la segunda recibe «oscuro».
function Temas() {
  return <>
    <Etiqueta />
    <Tema.Provider value="oscuro">
      <Etiqueta />
    </Tema.Provider>
  </>;
}

export default Temas;

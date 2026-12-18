import React, { useRef, useState } from 'react';

function Registro() {
  // Fijaos que guardamos dos cosas distintas. Una es el número de
  // visitas y otra es lo que vimos la última vez que consultamos.
  const visitas = useRef(0);
  const [dato, mostrar] = useState(0);
  // Pulsad tres veces Registrar. ¿Por qué sigue apareciendo un 0?
  // Hemos cambiado la referencia, pero dato sigue valiendo 0.
  // Ahora pulsad Consultar. Copiamos las visitas al estado y ya
  // vemos el 3 en pantalla.
  return <>
    <button onClick={() => { visitas.current++ }}>
      Registrar
    </button>
    <button onClick={() => mostrar(visitas.current)}>
      Consultar
    </button>
    <p>Última consulta: {dato}</p>
  </>;
}

export default Registro;

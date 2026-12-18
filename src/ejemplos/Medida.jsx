import React, { useRef, useState, useLayoutEffect } from 'react';

function Medida() {
  // Con ref accedemos al botón. En largo guardamos si mostramos el
  // texto largo y en ancho guardamos lo que mide.
  const ref = useRef(null);
  const [largo, cambiar] = useState(false);
  const [ancho, setAncho] = useState(0);
  // Aquí el botón ya tiene el texto nuevo. Lo medimos antes de que
  // el navegador lo muestre en pantalla.
  useLayoutEffect(() => {
    setAncho(ref.current.offsetWidth);
  }, [largo]);
  // Pulsad el botón y fijaos en los píxeles. Cada vez que cambia
  // largo volvemos a medirlo.
  return <>
    <button ref={ref} onClick={() => cambiar(!largo)}>
      {largo ? 'Cerrar todos los proyectos' : 'Ver'}
    </button>
    <p>Ancho: {ancho} px</p>
  </>;
}

export default Medida;

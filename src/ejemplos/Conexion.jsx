import React, { useSyncExternalStore } from 'react';

// ¿De dónde sale avisar? Nos la pasa React. El navegador la llama
// tanto si perdemos la conexión como si la recuperamos.
function conectar(avisar) {
  window.addEventListener('online', avisar);
  window.addEventListener('offline', avisar);
  // ¿Por qué hacemos dos removeEventListener? Porque antes hemos
  // registrado dos eventos y tenemos que quitar los dos.
  return () => {
    window.removeEventListener('online', avisar);
    window.removeEventListener('offline', avisar);
  };
}

function Conexion() {
  // Cuando le avisamos, React vuelve a consultar navigator.onLine.
  // Ojo, podemos estar conectados a una red y no tener Internet.
  const online = useSyncExternalStore(
    conectar, () => navigator.onLine
  );
  return <p>{online ? 'En línea' : 'Sin red'}</p>;
}

export default Conexion;

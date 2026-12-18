import React, { useState } from 'react';

function Saludo() {
  // Inicialmente dejamos el nombre vacío.
  const [nombre, setNombre] = useState('');
  // ¿Cómo sabemos lo que ha escrito el usuario? Con e.target.value
  // obtenemos todo el contenido del campo.
  // Probad a borrar el nombre. Al quedarse vacío, el operador OR
  // hace que aparezca «visitante».
  return <>
    <label>Nombre
      <input value={nombre}
        onChange={e =>
          setNombre(e.target.value)} />
    </label>
    <p>Hola, {nombre || 'visitante'}</p>
  </>;
}

export default Saludo;

import React, { useState, useTransition } from 'react';
import Lista from '../components/Lista.jsx';

function Busqueda() {
  // ¿Por qué tenemos dos estados? Uno guarda lo que escribimos y el
  // otro lo que utilizamos para filtrar la lista.
  const [texto, escribir] = useState('');
  const [filtro, filtrar] = useState('');
  const [pendiente, iniciar] = useTransition();
  function cambiar(e) {
    const valor = e.target.value;
    // Primero actualizamos el campo. La función que pasamos a iniciar
    // se ejecuta en ese momento, pero la actualización del filtro
    // tiene menos prioridad.
    escribir(valor);
    iniciar(() => filtrar(valor));
  }
  // Probad a escribir rápido. Si la lista se actualiza enseguida,
  // puede que no os dé tiempo a ver el aviso.
  return <>
    <input aria-label="Buscar" value={texto}
      onChange={cambiar} />
    {pendiente && <p>Actualizando…</p>}
    <Lista filtro={filtro} />
  </>;
}

export default Busqueda;

import guia from './guia.json';
import Favoritos from '../ejemplos/Favoritos.jsx';
import Saludo from '../ejemplos/Saludo.jsx';
import Proyectos from '../ejemplos/Proyectos.jsx';
import Cesta from '../ejemplos/Cesta.jsx';
import Partida from '../ejemplos/Partida.jsx';
import Conexion from '../ejemplos/Conexion.jsx';
import Pestana from '../ejemplos/Pestana.jsx';
import Reloj from '../ejemplos/Reloj.jsx';
import Medida from '../ejemplos/Medida.jsx';
import Estilo from '../ejemplos/Estilo.jsx';
import Foco from '../ejemplos/Foco.jsx';
import Registro from '../ejemplos/Registro.jsx';
import Editor from '../ejemplos/Editor.jsx';
import Notas from '../ejemplos/Notas.jsx';
import Contador from '../ejemplos/Contador.jsx';
import Temas from '../ejemplos/Temas.jsx';
import Busqueda from '../ejemplos/Busqueda.jsx';
import Diferido from '../ejemplos/Diferido.jsx';
import Diagnostico from '../ejemplos/Diagnostico.jsx';
import Formulario from '../ejemplos/Formulario.jsx';

// Aquí reunimos los componentes que hemos importado.
const componentes = {
  Favoritos, Saludo, Proyectos, Cesta, Partida, Conexion, Pestana, Reloj, Medida, Estilo, Foco, Registro, Editor, Notas, Contador, Temas, Busqueda, Diferido, Diagnostico, Formulario
};

// ¿Cómo mostramos el código de cada ejemplo? Con ?raw le pedimos
// a Vite que también nos lea los ficheros como texto.
const fuentes = import.meta.glob('../ejemplos/*.jsx', {
  eager: true,
  query: '?raw',
  import: 'default',
});

// Por ejemplo, si ficha.name vale Favoritos, buscamos el componente
// Favoritos y el contenido del fichero Favoritos.jsx.
export default guia.map(ficha => ({
  ...ficha,
  componente: componentes[ficha.name],
  codigo: fuentes['../ejemplos/' + ficha.name + '.jsx'],
}));

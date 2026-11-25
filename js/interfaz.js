import { Videoteca } from "./videoteca.js";
import { datosVideojuegos } from "./datos.js";
import {
  listarVideojuegos,
  filtrarVideojuegosPorPlataforma,
  contarPorCategoria,
  buscarPorTexto,
  anadir,
  mostrarEstadisticas,
  ordenar,
  fechaLegible,
  diasDesde,
} from "./logica.js";
import { Videojuegos } from "./videojuegos.js";

const videoteca = Videoteca.desdeDatos(datosVideojuegos);

const introVideojuegos = [];
for (const datos of datosVideojuegos){
  introVideojuegos.push(new Videojuegos(datos));
}

const nombreAplicacion = "Videoteca";
const DIAS_RECIENTES = 1095;
console.log(`${nombreAplicacion}: ${videoteca.total} videojuegos cargados.`);
console.table(introVideojuegos);

const LIMITE = 7;

console.log("---Todos los videojuegos---");
for (const videojuego of datosVideojuegos) {
  const etiqueta = videojuego.id <= LIMITE ? "Disponible" : "No disponible";
  console.log(
    `ID: ${videojuego.id}, Título: ${videojuego.titulo} . ${etiqueta}`,
  );
}

console.log("---Filtro---");
let encontrados = 0;
for (let i = 0; i < datosVideojuegos.length; i++) {
  const videojuego = datosVideojuegos[i];
  if (videojuego.plataforma === "PC" && videojuego.precio < 50) {
    console.log(videojuego);
    encontrados++;
  }
}

console.log(
  `Se han encontrado ${encontrados} videojuegos que cumplen los criterios de búsqueda.`,
);

console.log("---Elementos por categoría---");
let accion = 0;
let simuladores = 0;
let aventura = 0;
let carreras = 0;
let deportes = 0;
let supervivencia = 0;

for (const videojuego of datosVideojuegos) {
  const categorias = videojuego.Categoria.split(","); //"slpit" separa las categorias por comas
  for (const categoria of categorias) {
    switch (
      categoria.trim() // "trim" eliminia los espacios en blanco
    ) {
      case "Acción":
        accion++;
        break;
      case "Simuladores":
        simuladores++;
        break;
      case "Aventura":
        aventura++;
        break;
      case "Carreras":
        carreras++;
        break;
      case "Deportes":
        deportes++;
        break;
      case "Supervivencia":
        supervivencia++;
        break;
      default:
        console.log("Valores inesperados");
    }
  }
}

console.log(`Acción: ${accion}`);
console.log(`Simuladores: ${simuladores}`);
console.log(`Aventura: ${aventura}`);
console.log(`Carreras: ${carreras}`);
console.log(`Deportes: ${deportes}`);
console.log(`Supervivencia: ${supervivencia}`);

listarVideojuegos(introVideojuegos);
filtrarVideojuegosPorPlataforma(introVideojuegos, "PC", 40);
filtrarVideojuegosPorPlataforma(introVideojuegos, "PlayStation 5", 50);
contarPorCategoria(introVideojuegos);

//Pintar nuestro html

function pintarEstadisticas(videojuegos) {
    const panel = document.querySelector("#estadisticas");
    panel.replaceChildren();
    const datos = videoteca.estadisticas();

    if (datos === null) {
        elemento.textContent = "No hay videojuegos para mostrar estadísticas.";
        return;
    }

    const lineas = [`${datos.total} precio en total`,
                    `${datos.media} precio medio`,
                    `${datos.tipo} son Simuladores`,
                    `${datos.caros} son los mas caros`
    ];

    const elementos = lineas.map(dato => {
      const li = document.createElement("li");
      li.textContent = dato;
      return li;
    });

    panel.append(...elementos);
}

const listado = document.querySelector("#listado");
const buscador = document.querySelector("#buscador");

function crearTarjeta(videojuego) {
  const tarjeta = document.createElement("article");
  tarjeta.classList.add("tarjeta");

  const titulo = document.createElement("h3");
  titulo.textContent = videojuego.titulo;

  const datos = document.createElement("p");
  datos.textContent = videojuego.descripcion();

  const fecha = document.createElement("p");
  fecha.classList.add("fecha");
  fecha.textContent = fechaLegible(videojuego.fechaLanzamiento);
  if (diasDesde(videojuego.fechaLanzamiento) <= DIAS_RECIENTES) {
    tarjeta.classList.add("reciente");
  }

  tarjeta.append(titulo, datos, fecha);
  return tarjeta;
}

function pintar(videojuegos) {
  listado.replaceChildren();

  for (const videojuego of videojuegos) {
    listado.append(crearTarjeta(videojuego));
  }
}

pintar(videoteca.listar());
//Estado y Actualizar botones
let textoBuscado = "";
let criterio = "ninguno";

function actualizar() {
  const encontrados = videoteca.buscar(textoBuscado);
  const ordenadas = ordenar(encontrados, criterio);
  pintar(ordenadas);
  pintarResumen(ordenadas.length);
  pintarEstadisticas(videoteca.listar());
}

buscador.addEventListener("input", () => {
  textoBuscado = buscador.value;
  actualizar();
});

function pintarResumen(mostrados) {
  const resumen = document.querySelector("#resumen");

  if (mostrados > 0) {
    resumen.textContent = `Mostrando ${mostrados} de ${videoteca.total} Videojuegos`;
  } else {
    resumen.textContent = `No hay videojuegos que contengan "${textoBuscado}"`;
  }
}

//Cookies

function guardarCookie(nombre, valor, dias) {
  const segundos = dias * 24 * 60 * 60;
  const texto = encodeURIComponent(valor);
  document.cookie = `${nombre}=${texto}; max-age=${segundos}; path=/`;
}


function leerCookie(nombre) {
  const partes = document.cookie.split("; ");
  for (const parte of partes) {
    const [clave, valor] = parte.split("=");
    if (clave === nombre) {
      return decodeURIComponent(valor);
    }
  }
  return null;
}

function elegirOrden(nuevo) {
  criterio = nuevo;
  guardarCookie("orden", criterio, 30);
  actualizar();
}

document.querySelector("#ordenNombre")
  .addEventListener("click", () => elegirOrden("titulo"));

document.querySelector("#ordenPrecio")
  .addEventListener("click", () => elegirOrden("precio"));

document.querySelector("#ordenFecha")
  .addEventListener("click", () => elegirOrden("fecha"));

criterio = leerCookie("orden") ?? "ninguno";
actualizar();

    // Expresión regular para validar el título
    const patron = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]{3,40}$/;
    const formulario = document.querySelector("#formulario-videojuego");
    const campoNombre = document.querySelector("#nuevoTitulo");
    const aviso = document.querySelector("#aviso");

    formulario.addEventListener("submit", (event) => {
    event.preventDefault();   // que no recargue la página
    const nombre = campoNombre.value.trim();
      if (!patron.test(nombre)) {
      aviso.textContent = "Entre 3 y 40 letras o espacios.";
      return;
      }
      aviso.textContent = "Se ha añadido correctamente el videojuego";

    const videojuego = new Videojuegos({
      titulo: nombre,
      Categoria: "Sin categoría",
      plataforma: "PC",
      tamaño: "Sin datos",
      precio: 0,
      fechaLanzamiento: new Date().toISOString().slice(0, 10),
    });

    videoteca.anadir(videojuego);

    campoNombre.value = ""; //Deja vacío el input para que podamos escribir otro videojuego.
    actualizar();
});
import { Videoteca } from "./videoteca.js";
import {
  ordenar,
  fechaLegible,
  diasDesde,
} from "./logica.js";
import { Videojuegos } from "./videojuegos.js";

let videoteca = null;

const DIAS_RECIENTES = 1095;

// Estado y actualizar botones
let textoBuscado = "";
let criterio = "ninguno";

// Pintar nuestro HTML

function pintarEstadisticas() {
  const panel = document.querySelector("#estadisticas");
  panel.replaceChildren();
  const datos = videoteca.estadisticas();

  if (datos === null) {
    panel.textContent = "No hay videojuegos para mostrar estadísticas.";
    return;
  }

  const lineas = [
    `${datos.total} precio en total`,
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

// Estado y actualizar botones

function actualizar() {
  if (videoteca === null) {
    return;
  }

  const encontrados = videoteca.buscar(textoBuscado);
  const ordenadas = ordenar(encontrados, criterio);

  pintar(ordenadas);
  pintarResumen(ordenadas.length);
  pintarEstadisticas();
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

// Cookies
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

// Expresión regular para validar el título
const patron = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]{3,40}$/;
const formulario = document.querySelector("#formulario-videojuego");
const campoNombre = document.querySelector("#nuevoTitulo");
const aviso = document.querySelector("#aviso");

formulario.addEventListener("submit", (event) => {
  event.preventDefault();

  if (videoteca === null) {
    aviso.textContent = "Espera a que se carguen los videojuegos.";
    return;
  }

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

  campoNombre.value = "";
  actualizar();
});

//fetch("datos/videojuegos.json") // todavía no hay datos
  //.then((respuesta) => respuesta.json())
  //.then((lista) => {
    //videoteca = Videoteca.desdeDatos(lista);
    //actualizar();
  //})
  //.catch((error) => {
    //console.error("Error al cargar los videojuegos:", error);
  //});

async function cargarVideojuegos() {
  const respuesta = await fetch ("datos/videojuegos.json");
  if (!respuesta.ok) {
    throw new Error("Error " + respuesta.status);
  }
  return await respuesta.json();
}

//function esperar(ms) {
  //return new Promise((resolve) => {
    //setTimeout(resolve, ms);
  //});
//}


async function iniciar() {
  estadoCarga.textContent = "Cargando...";
  try{
    //await esperar(2000);
    const lista = await cargarVideojuegos();
    videoteca = Videoteca.desdeDatos(lista);
    estadoCarga.textContent="";
    actualizar();
  } catch (error){
    estadoCarga.textContent = "No se pudieron cargar los videojuegos. ";
  }
}
iniciar();
import { Videojuegos } from "./videojuegos.js";
import { buscarPorTexto, anadir } from "./logica.js";

/**
 * Gestiona una colección de videojuegos y permite
 * añadir, buscar, listar y eliminar videojuegos.
 */
export class Videoteca {

    /**
     * Crea una videoteca con una colección de videojuegos.
     * @param {Videojuegos[]} videojuegos - Array de videojuegos.
     */
    constructor(videojuegos) {
        this._videojuegos = videojuegos;
    }

    /**
     * Obtiene el número total de videojuegos de la colección.
     * @returns {number} El número total de videojuegos.
     */
    get total() {
        return this._videojuegos.length;
    }

    /**
     * Devuelve una copia del array de videojuegos.
     * @returns {Videojuegos[]} La lista de videojuegos.
     */
    listar() {
        return [...this._videojuegos];
    }

    /**
     * Añade un videojuego a la colección.
     * @param {Videojuegos} videojuego - El videojuego que se quiere añadir.
     */
    anadir(videojuego) {
        return anadir(this._videojuegos, videojuego);
    }

    /**
     * Busca videojuegos por su título o categoría.
     * @param {string} texto - El texto que se quiere buscar.
     * @returns {Videojuegos[]} Los videojuegos que coinciden con la búsqueda.
     */
    buscar(texto) {
        return buscarPorTexto(this._videojuegos, texto);
    }

    /**
     * Elimina un videojuego de la colección mediante su ID.
     * @param {number} id - El identificador del videojuego que se quiere eliminar.
     */
    eliminar(id) {
        for (let i = 0; i < this._videojuegos.length; i++) {
            if (this._videojuegos[i].id === id) {
                this._videojuegos.splice(i, 1);
                console.log(`Se ha eliminado el videojuego con ID ${id}.`);
                return;
            }
        }
    }

    /**
     * Crea una videoteca a partir de un array de datos de videojuegos.
     * @param {Object[]} datos - Array con los datos de los videojuegos.
     * @returns {Videoteca} Una nueva instancia de Videoteca.
     */
    static desdeDatos(datos) {
        // const videojuegos = [];
        // for (const d of datos) {
        //     videojuegos.push(new Videojuegos(d));
        // }
        const videojuegos = datos.map((d) => new Videojuegos(d));
        
        return new Videoteca(videojuegos);
    }

    estadisticas() {
        if (this._videojuegos.length === 0) {
            return null;
        }
        const total = this._videojuegos.reduce((suma, v) => suma + v.precio, 0); 
        const tipo = this._videojuegos.filter((v) => v.categoria === "Simuladores").length; 
        const caros = this._videojuegos.filter((v) => v.precio > 60).map((v) => v.titulo);
        
        return { total: total, 
                 media: (total / this._videojuegos.length).toFixed(2), 
                 tipo: tipo, 
                 caros: caros};
    }
}
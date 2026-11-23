import { Videojuegos } from "./videojuegos.js";
import { buscarPorTexto, anadir } from "./logica.js";

export class Videoteca {
    constructor(videojuegos) {
        this._videojuegos = videojuegos;
    }

    get total() {
        return this._videojuegos.length;
    }

    listar() {
        return [...this._videojuegos];
    }

    anadir(videojuego) {
        return anadir(this._videojuegos, videojuego)
    }

    buscar(texto) {
        return buscarPorTexto(this._videojuegos, texto);
    }

    eliminar(id) {
        for (let i = 0; i < this._videojuegos.length; i++) {
            if (this._videojuegos[i].id === id) {
                this._videojuegos.splice(i, 1);
                console.log(`Se ha eliminado el videojuego con ID ${id}.`);
                return;
            }
        }
    }

    static desdeDatos(datos) {
        const videojuegos = [];
        for (const d of datos) {
            videojuegos.push(new Videojuegos(d));
        }
        return new Videoteca(videojuegos);
    }

}


/**
 * Representa un videojuego con sus datos principales,
 * como título, categoría, plataforma, tamaño, precio y fecha de lanzamiento.
 */
export class Videojuegos {

    /**
     * Crea un videojuego con los datos recibidos.
     * @param {Object} datos - Datos del videojuego.
     */
    constructor(datos) {
        this.id = datos.id;
        this.titulo = datos.titulo;
        this.categoria = datos.Categoria;
        this.plataforma = datos.plataforma;
        this.tamaño = datos.tamaño;
        this.precio = datos.precio;
        this.fechaLanzamiento = datos.fechaLanzamiento;
    }

    /**
     * Obtiene el precio del videojuego.
     * @returns {number} El precio del videojuego.
     */
    get precio() {
        return this._precio;
    }

    /**
     * Establece el precio del videojuego comprobando que sea válido.
     * @param {number} cantidad - El precio que se quiere establecer.
     */
    set precio(cantidad) {
        if (typeof cantidad !== "number" || cantidad < 0) {
            throw new Error(`Cantidad no válida en «${this.titulo}»: ${cantidad}`);
        }
        this._precio = cantidad;
    }

    /**
     * Obtiene el precio del videojuego expresado en euros y céntimos.
     * @returns {string} El precio en formato de texto.
     */
    get precioTexto() {
        const euros = Math.floor(this.precio);
        const centimos = Math.round((this.precio - euros) * 100);

        return `${euros} euros y ${centimos} centimos`;
    }

    /**
     * Devuelve una descripción con las características del videojuego.
     * @returns {string} La descripción del videojuego.
     */
    descripcion() {
        return `Categoria: ${this.categoria}, 
        Plataforma: ${this.plataforma}, 
        Tamaño: ${this.tamaño}, 
        Precio: ${this.precioTexto}`;
    }
}
const {
    formatearPrecio,
    calcularDescuento
} = require("./utilidades");

class Carrito {

    constructor(usuario) {
        this.usuario = usuario;
        this.items = [];
    }

    agregar(producto, cantidad) {

        if (!producto.hayStock(cantidad)) {
            return `No hay suficiente stock de ${producto.nombre}.`;
        }

        this.items.push({
            producto: producto,
            cantidad: cantidad
        });

        return `${cantidad} unidad(es) de ${producto.nombre} agregada(s) al carrito.`;
    }

    subtotal() {

        let totalSinDescuento = 0;

        for (let item of this.items) {

            const precioProducto = item.producto.precio;
            const cantidadProducto = item.cantidad;

            totalSinDescuento =
                totalSinDescuento + precioProducto * cantidadProducto;
        }

        return totalSinDescuento;
    }

    total() {

        const subtotalCompra = this.subtotal();

        if (this.usuario.esVip) {
            return calcularDescuento(subtotalCompra, 10);
        }

        return subtotalCompra;
    }

    recibo() {

        let textoRecibo = "";

        textoRecibo =
            textoRecibo +
            "================================\n";

        textoRecibo =
            textoRecibo +
            "          RECIBO DE COMPRA\n";

        textoRecibo =
            textoRecibo +
            "================================\n";

        textoRecibo =
            textoRecibo +
            this.usuario.saludo() +
            "\n\n";

        textoRecibo =
            textoRecibo +
            "Productos comprados:\n";

        for (let item of this.items) {

            const nombre = item.producto.nombre;
            const cantidad = item.cantidad;
            const precio = item.producto.precio;

            const totalProducto = precio * cantidad;

            textoRecibo =
                textoRecibo +
                `${nombre} - Cantidad: ${cantidad} - Total: ${formatearPrecio(totalProducto)}\n`;
        }

        textoRecibo =
            textoRecibo +
            "\nSubtotal: " +
            formatearPrecio(this.subtotal()) +
            "\n";

        if (this.usuario.esVip) {

            textoRecibo =
                textoRecibo +
                "Descuento VIP: 10%\n";
        }

        textoRecibo =
            textoRecibo +
            "Total a pagar: " +
            formatearPrecio(this.total()) +
            "\n";

        textoRecibo =
            textoRecibo +
            "================================";

        return textoRecibo;
    }
}

module.exports = Carrito;

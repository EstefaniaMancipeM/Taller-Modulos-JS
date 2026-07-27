function formatearPrecio(precio) {

    return precio.toLocaleString("es-CO", {
        style: "currency",
        currency: "COP"
    });
}

function esEmailValido(email) {

    return email.includes("@") && email.includes(".");
}

function calcularDescuento(precio, porcentaje) {

    const valorDescuento = precio * porcentaje / 100;

    return precio - valorDescuento;
}

module.exports = {
    formatearPrecio,
    esEmailValido,
    calcularDescuento
};
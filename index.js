const Producto = require("./producto");
const Usuario = require("./usuario");
const Carrito = require("./carrito");

const {
    esEmailValido
} = require("./utilidades");


// Creamos un usuario
const cliente = new Usuario(
    "Estefanía",
    "estefania@gmail.com",
    true
);


// Verificamos el correo
console.log("¿El correo es válido?");

console.log(esEmailValido(cliente.email));

console.log("");


// Creamos dos productos
const computador = new Producto(
    "Computador Lenovo",
    2500000,
    "Computadores",
    4
);

const teclado = new Producto(
    "Teclado mecánico",
    180000,
    "Accesorios",
    8
);


// Mostramos la información de los productos
console.log("PRODUCTOS DISPONIBLES");

console.log(computador.ficha());
console.log(teclado.ficha());

console.log("");


// Creamos el carrito para el cliente
const carritoCliente = new Carrito(cliente);


// Agregamos productos que sí tienen stock
console.log(carritoCliente.agregar(computador, 1));

console.log(carritoCliente.agregar(teclado, 2));


// Intentamos agregar más unidades de las disponibles
console.log(carritoCliente.agregar(computador, 10));

console.log("");


// Mostramos el recibo final
console.log(carritoCliente.recibo());

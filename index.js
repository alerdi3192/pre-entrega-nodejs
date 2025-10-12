import { agregarProducto, eliminarProducto, obtenerProducto, obtenerProductos } from "./fakestoreAPI.js"

const argumentos = process.argv.slice(2)
console.log()
console.log(argumentos)
console.log()
/*
if (argumentos[0] == "GET" && argumentos[1] == "products") {
    obtenerProductos()
} else if (argumentos[0] == "GET" && argumentos[1].includes("products/")) {
    obtenerProducto(argumentos[1])
} else if (argumentos[0] == "POST" && argumentos[1] == "products" && argumentos[2] && argumentos[3] && argumentos[4]) {
    const producto = {
        title: argumentos[2],
        price: argumentos[3],
        category: argumentos[4]
    }
    agregarProducto(producto)
} else if (argumentos[0] == "DELETE" && argumentos[1].includes("products/")) {
    eliminarProducto(argumentos[1])
} else {
    console.log("Comando erroneo")
}
*/

if (argumentos[0] == "GET") {
    if (argumentos[1] == "products") {
        obtenerProductos()
    } else { obtenerProducto(argumentos[1]) }
} else if (argumentos[0] == "POST" && argumentos[1] == "products" && argumentos[2] && argumentos[3] && argumentos[4]) {
    const producto = {
        title: argumentos[2],
        price: argumentos[3],
        category: argumentos[4]
    }
    agregarProducto(producto)
} else if (argumentos[0] == "DELETE" && argumentos[1].includes("products/")) {
    eliminarProducto(argumentos[1])
} else {
    console.log("Comando erroneo")
}
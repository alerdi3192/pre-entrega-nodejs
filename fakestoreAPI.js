
export async function obtenerProductos() {
    try {
        const response = await fetch("https://fakestoreapi.com/products", {
            method: "GET"
        })
        const data = await response.json()
        console.log("Todos los productos: ")
        data.map((producto) => {
            console.log(producto)
        })
    } catch(error) {
        console.log(error)
    }
}
//obtenerProductos();


export async function obtenerProducto(id) {
    try {
        const response = await fetch(`https://fakestoreapi.com/${id}`, {
            method: "GET"
        })
        const data = await response.json()
        console.log("Información del producto: ", data)
    } catch(error) {
        console.log(error)
    }
}
//obtenerProducto("products/15");


export async function agregarProducto(producto) {
    try {
        const response = await fetch("https://fakestoreapi.com/products", {
            method: "POST",
            headers: {
                "Content-Type":"application/json"
            },
            body: JSON.stringify(producto)
        })
        const data = await response.json()
        console.log("Producto agregado: ", data)
    } catch(error) {
        console.log(error)
    }
}
/*
agregarProducto({
    "title": "nombre de prueba",
    "price": 10,
    "category": "categoría de prueba",
})
*/


export async function eliminarProducto(id) {
    try {
        const response = await fetch(`https://fakestoreapi.com/${id}`, {
            method: "DELETE"
        })
        const data = await response.json()
        console.log("Producto eliminado: ", data)
    } catch (error) {
        console.log(error)
    }
}
//eliminarProducto("products/15")


/*
async function actualizarProducto(producto) {
    try {
        const response = await fetch(`https://fakestoreapi.com/products/${producto.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(producto)
        })
        const data = await response.json()
        console.log("Producto actualizado: ", data)
    } catch (error) {
        console.log(error)
    }
}
actualizarProducto({
  "id": 10,
  "title": "prueba",
  "price": 1,
  "description": "producto de prueba",
  "category": "prueba",
  "image": "http://example.com",
})
*/


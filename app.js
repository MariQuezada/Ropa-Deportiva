// Clase Producto
class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }
}

// Clase Carrito
class Carrito {
    constructor() {
        const carritoStorage = JSON.parse(localStorage.getItem("carrito")) || [];
        this.productos = carritoStorage.map(p => new Producto(p.nombre, p.precio));
        this.total = this.productos.reduce((acc, prod) => acc + prod.precio, 0);
    }

    agregar(producto) {
        this.productos.push(producto);
        this.total += producto.precio;
        this.guardar();
    }

    vaciar() {
        this.productos = [];
        this.total = 0;
        this.guardar();
    }

    guardar() {
        localStorage.setItem("carrito", JSON.stringify(this.productos));
    }
}

// Datos de la tienda
const tienda = {
    ropa: [
        new Producto("Playera de Compresión", 800),
        new Producto("Joggers Deportivos", 700),
        new Producto("Camisa Azul", 650),
        new Producto("Playera de Licra", 400)
    ],
    calzado: [
        new Producto("Tenis Deportivos Azules", 900),
        new Producto("Tenis Deportivos Blancos", 750),
        new Producto("Tenis Deportivos Negros", 1200),
        new Producto("Tenis Deportivos Beige", 1000)
    ],
    accesorios: [
        new Producto("Termo termico rojo", 1000),
        new Producto("Mochila negra", 750),
        new Producto("Guantes negros", 350),
        new Producto("Gorra azul", 730)
    ]
};

const carrito = new Carrito();
const productosContainer = document.getElementById("productos-container");
const modal = document.getElementById("modal-carrito");
const listaCarrito = document.getElementById("lista-carrito");
const totalCarrito = document.getElementById("total-carrito");

// Función para mostrar productos
function mostrarProductos(categoria) {
    productosContainer.innerHTML = "";
    tienda[categoria].forEach((producto, index) => {
        const card = document.createElement("div");
        card.classList.add("producto-card");
        card.innerHTML = `
            <h3>${producto.nombre}</h3>
            <p>$${producto.precio}</p>
            <button id="agregar-${index}">Agregar al carrito</button>
        `;
        productosContainer.appendChild(card);

        // Evento para agregar al carrito
        document.getElementById(`agregar-${index}`).addEventListener("click", () => {
            carrito.agregar(producto);
            alert(`Agregaste ${producto.nombre}\nTotal: $${carrito.total}`);
        });
    });
}

// Mostrar carrito
function mostrarCarrito() {
    listaCarrito.innerHTML = "";
    carrito.productos.forEach(prod => {
        const li = document.createElement("li");
        li.textContent = `${prod.nombre} - $${prod.precio}`;
        listaCarrito.appendChild(li);
    });
    totalCarrito.textContent = carrito.total;
    modal.style.display = "flex";
}

// Eventos de botones
document.querySelectorAll(".categoria-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        mostrarProductos(btn.dataset.categoria);
    });
});

document.getElementById("ver-carrito").addEventListener("click", mostrarCarrito);
document.getElementById("cerrar-carrito").addEventListener("click", () => modal.style.display = "none");
document.getElementById("vaciar-carrito").addEventListener("click", () => {
    carrito.vaciar();
    mostrarCarrito();
});

/*let tienda = {
    ropa: [
        { nombre: "Playera de Compresión", precio: 800 },
        { nombre: "Joggers Deportivos", precio: 700 },
        { nombre: "Camisa Azul", precio: 650 },
        { nombre: "Playera de Licra", precio: 400 },
    ],
    calzado: [
        { nombre: "Tenis Deportivos Azules", precio: 900 },
        { nombre: "Tenis Deportivos Blancos", precio: 750 },
        { nombre: "Tenis Deportivos Negros", precio: 1200 },
        { nombre: "Tenis Deportivos Beige", precio: 1000 },
    ],
    accesorios: [
        { nombre: "Termo termico rojo", precio: 1000 },
        { nombre: "Mochila negra", precio: 750 },
        { nombre: "Guantes negros", precio: 350 },
        { nombre: "Gorra azul", precio: 730 },
    ]
};

let total = 0;
let continuar = true;
let carrito = [];

// Muestra total y productos comprados
function mostrarTotal() {
    if (carrito.length === 0) {
        alert("No has comprado nada aún.");
    } else {
        let mensaje = "Tus compras:\n";
        for (let i = 0; i < carrito.length; i++) {
            mensaje += (i + 1) + "- " + carrito[i].nombre + " ($" + carrito[i].precio + ")\n";
        }
        mensaje += "\nTotal: $" + total;
        alert(mensaje);
    }
}

// Agrega producto al carrito y suma al total
function agregarProducto(producto) {
    carrito.push(producto);
    total += producto.precio;
    alert("Agregaste: " + producto.nombre + "\nTu total actual: $" + total);
}

// Menú de productos por categoría
function menuProductos(categoria, productos) {
    let continuarCategoria = true;

    while (continuarCategoria) {
        let menu = "Has ingresado a " + categoria + ":\n";

        for (let i = 0; i < productos.length; i++) {
            menu += (i + 1) + "- " + productos[i].nombre +
                    " ($" + productos[i].precio + ")\n";
        }

        menu += (productos.length + 1) + "- Ver total y productos comprados\n";
        menu += (productos.length + 2) + "- Volver al menú principal";

        let opcion = parseInt(prompt(menu)); // <-- Convertir a número

        if (!isNaN(opcion)) {
            if (opcion >= 1 && opcion <= productos.length) {
                agregarProducto(productos[opcion - 1]);
            } 
            else if (opcion === productos.length + 1) {
                mostrarTotal();
            } 
            else if (opcion === productos.length + 2) {
                continuarCategoria = false;
            } 
            else {
                alert("Opción inválida");
            }
        } else {
            alert("Debes ingresar un número válido");
        }
    }
}

// Menú principal
while (continuar) {
    let opcion = parseInt(prompt(`Bienvenido@ a nuestra tienda:
1- Ropa
2- Calzado
3- Accesorios
4- Ver total y productos comprados
5- Salir`));

    if (!isNaN(opcion)) {
        switch (opcion) {
            case 1:
                menuProductos("Ropa", tienda.ropa);
                break;
            case 2:
                menuProductos("Calzado", tienda.calzado);
                break;
            case 3:
                menuProductos("Accesorios", tienda.accesorios);
                break;
            case 4:
                mostrarTotal();
                break;
            case 5:
                continuar = false;
                break;
            default:
                alert("Opción inválida");
        }
    } else {
        alert("Debes ingresar un número válido");
    }
}
*/
const API_URL = "https://inventario-backend-4faz.onrender.com/productos";
async function obtenerProductos() {

    const res = await fetch(API_URL);
    const datos = await res.json();

    const tabla = document.getElementById("tabla");
    const contador = document.getElementById("contador");
    const totalInventario = document.getElementById("totalInventario");

    tabla.innerHTML = "";

    let total = 0;

    datos.forEach(prod => {

        total += prod.precio * prod.existencia;

        tabla.innerHTML += `
        <tr>
            <td>${prod.nombre}</td>
            <td>$${prod.precio}</td>
            <td>${prod.existencia}</td>
            <td>
                <button
                class="btnEliminar"
                onclick="eliminarProducto('${prod._id}')">
                🗑 Eliminar
                </button>
            </td>
        </tr>
        `;
    });

    contador.innerText = datos.length;
    totalInventario.innerText = `$${total}`;
}

document.getElementById("formProducto")
.addEventListener("submit", async (e) => {

    e.preventDefault();

    const nuevoProducto = {
        nombre: document.getElementById("nombre").value,
        precio: Number(document.getElementById("precio").value),
        existencia: Number(document.getElementById("existencia").value)
    };

    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(nuevoProducto)
    });

    document.getElementById("formProducto").reset();

    obtenerProductos();
});

async function eliminarProducto(id) {

    if (confirm("¿Eliminar producto?")) {

        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        obtenerProductos();
    }
}

document.getElementById("buscador")
.addEventListener("keyup", function () {

    const texto = this.value.toLowerCase();

    const filas = document.querySelectorAll("#tabla tr");

    filas.forEach(fila => {

        const contenido = fila.textContent.toLowerCase();

        fila.style.display =
            contenido.includes(texto)
            ? ""
            : "none";
    });
});

obtenerProductos();
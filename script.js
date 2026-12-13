const buscador = document.getElementById("busqueda");

if (buscador) {
    buscador.addEventListener("keyup", () => {
        const texto = buscador.value.toLowerCase();
        const productos = document.querySelectorAll(".producto");

        productos.forEach(producto => {
            const nombre = (producto.dataset.nombre || "").toLowerCase();
            if (nombre.includes(texto)) {
                producto.style.display = "block";
            } else {
                producto.style.display = "none";
            }
        });
    });
}

function formatearCOP(valor) {
    return "$" + Number(valor).toLocaleString("es-CO");
}

function actualizarPreciosDesdeJSON() {
    fetch("productos.json")
        .then(response => {
            if (!response.ok) {
                throw new Error("No se pudo cargar productos.json");
            }
            return response.json();
        })
        .then(data => {
            if (!data || !Array.isArray(data.productos)) return;

            const tarjetas = document.querySelectorAll(".producto");

            tarjetas.forEach((tarjeta, index) => {
                const enlaceEl = tarjeta.querySelector("a.boton");
                const precioEl = tarjeta.querySelector("span");
                if (!precioEl) return;

                const hrefTarjeta = enlaceEl ? enlaceEl.getAttribute("href") : "";
                const itemJSON =
                    data.productos.find(p => p.enlace && p.enlace === hrefTarjeta) ||
                    data.productos[index];

                if (itemJSON && itemJSON.precio !== undefined && itemJSON.precio !== null) {
                    precioEl.textContent = formatearCOP(itemJSON.precio);
                }
            });
        })
        .catch(error => {
            console.error("Error cargando precios desde JSON:", error);
        });
}

document.addEventListener("DOMContentLoaded", actualizarPreciosDesdeJSON);

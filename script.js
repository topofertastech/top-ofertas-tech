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

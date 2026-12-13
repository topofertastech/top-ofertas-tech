const buscador = document.getElementById("busqueda");
const enlacesNav = document.querySelectorAll("nav a");
const productos = document.querySelectorAll(".producto");

let filtroActual = "todos";

function aplicarFiltros() {
    const textoBusqueda = buscador ? buscador.value.toLowerCase().trim() : "";

    productos.forEach(producto => {
        const nombre = (producto.dataset.nombre || "").toLowerCase();

        let coincideCategoria = true;

        if (filtroActual === "gaming") {
            coincideCategoria =
                nombre.includes("gaming") ||
                nombre.includes("nintendo") ||
                nombre.includes("dualsense") ||
                nombre.includes("ps5") ||
                nombre.includes("playstation") ||
                nombre.includes("monitor curvo");
        } else if (filtroActual === "internet") {
            coincideCategoria =
                nombre.includes("starlink") ||
                nombre.includes("internet") ||
                nombre.includes("wi-fi") ||
                nombre.includes("wifi") ||
                nombre.includes("router") ||
                nombre.includes("5g");
        } else if (filtroActual === "tecnologia") {
            coincideCategoria =
                nombre.includes("starlink") ||
                nombre.includes("nintendo") ||
                nombre.includes("monitor") ||
                nombre.includes("hisense") ||
                nombre.includes("tcl") ||
                nombre.includes("dualsense") ||
                nombre.includes("tablet") ||
                nombre.includes("lenovo") ||
                nombre.includes("samsung") ||
                nombre.includes("redmi") ||
                nombre.includes("moto g67") ||
                nombre.includes("power bank") ||
                nombre.includes("macbook");
        }

        const coincideBusqueda = nombre.includes(textoBusqueda);

        if (coincideCategoria && coincideBusqueda) {
            producto.style.display = "block";
        } else {
            producto.style.display = "none";
        }
    });
}

if (buscador) {
    buscador.addEventListener("keyup", aplicarFiltros);
}

enlacesNav.forEach(enlace => {
    enlace.addEventListener("click", (e) => {
        const textoEnlace = enlace.textContent.trim().toLowerCase();

        if (textoEnlace.includes("inicio")) {
            e.preventDefault();
            filtroActual = "todos";
        } else if (textoEnlace.includes("gaming")) {
            e.preventDefault();
            filtroActual = "gaming";
        } else if (textoEnlace.includes("internet")) {
            e.preventDefault();
            filtroActual = "internet";
        } else if (textoEnlace.includes("tecnología") || textoEnlace.includes("tecnologia")) {
            e.preventDefault();
            filtroActual = "tecnologia";
        }

        enlacesNav.forEach(item => item.classList.remove("activo"));
        enlace.classList.add("activo");

        aplicarFiltros();

        const seccionProductos = document.getElementById("productos");
        if (seccionProductos) {
            seccionProductos.scrollIntoView({ behavior: "smooth" });
        }
    });
});
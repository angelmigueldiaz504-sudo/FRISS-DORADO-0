// =========================
// CARRUSELES FRISS DORADO
// =========================

const carruseles = document.querySelectorAll(".categoria");

carruseles.forEach((categoria) => {

    const productos = categoria.querySelectorAll(".producto");
    const indicadores = categoria.querySelectorAll(".indicadores span");

    const btnIzquierda = categoria.querySelector(".izquierda");
    const btnDerecha = categoria.querySelector(".derecha");

    let indice = 0;
    let intervalo;

    function mostrarProducto(posicion){

        productos.forEach(producto=>{
            producto.classList.remove("activo");
        });

        indicadores.forEach(indicador=>{
            indicador.classList.remove("activo");
        });

        productos[posicion].classList.add("activo");
        indicadores[posicion].classList.add("activo");

    }

    function siguiente(){

        indice++;

        if(indice >= productos.length){
            indice = 0;
        }

        mostrarProducto(indice);

    }

    function anterior(){

        indice--;

        if(indice < 0){
            indice = productos.length - 1;
        }

        mostrarProducto(indice);

    }

    btnDerecha.addEventListener("click", siguiente);
    btnIzquierda.addEventListener("click", anterior);

    function iniciarCarrusel(){
        intervalo = setInterval(siguiente, 5000);
    }

    function detenerCarrusel(){
        clearInterval(intervalo);
    }

    iniciarCarrusel();

    const carrusel = categoria.querySelector(".carousel");

    carrusel.addEventListener("mouseenter", detenerCarrusel);
    carrusel.addEventListener("mouseleave", iniciarCarrusel);

    indicadores.forEach((indicador, posicion)=>{

        indicador.addEventListener("click", ()=>{

            indice = posicion;
            mostrarProducto(indice);

        });

    });

    mostrarProducto(indice);

});


// =========================
// MENÚ COMPLETO
// =========================

const abrirMenu = document.getElementById("abrirMenu");
const modal = document.getElementById("modalMenu");
const cerrar = document.querySelector(".cerrar");

const imagen = document.getElementById("imagenMenu");

const anteriorMenu = document.querySelector(".menu-prev");
const siguienteMenu = document.querySelector(".menu-next");

const contador = document.getElementById("contadorMenu");

const menus = [

    "Imagenes/Menu1.jpg",
    "Imagenes/Menu2.jpg",
    "Imagenes/Menu3.jpg",
    "Imagenes/Menu4.jpg",
    "Imagenes/Menu5.jpg",
    "Imagenes/Menu6.jpg"

];

let pagina = 0;

function actualizarMenu(){

    imagen.src = menus[pagina];

    contador.textContent =
        `Página ${pagina + 1} de ${menus.length}`;

}

abrirMenu.addEventListener("click", ()=>{

    pagina = 0;
    actualizarMenu();

    modal.style.display = "block";

});

cerrar.addEventListener("click", ()=>{

    modal.style.display = "none";

});

window.addEventListener("click",(e)=>{

    if(e.target === modal){

        modal.style.display = "none";

    }

});

anteriorMenu.addEventListener("click", ()=>{

    pagina--;

    if(pagina < 0){

        pagina = menus.length - 1;

    }

    actualizarMenu();

});

siguienteMenu.addEventListener("click", ()=>{

    pagina++;

    if(pagina >= menus.length){

        pagina = 0;

    }

    actualizarMenu();

});

document.addEventListener("keydown",(e)=>{

    if(modal.style.display !== "block") return;

    if(e.key === "ArrowLeft"){

        anteriorMenu.click();

    }

    if(e.key === "ArrowRight"){

        siguienteMenu.click();

    }

    if(e.key === "Escape"){

        modal.style.display = "none";

    }

});
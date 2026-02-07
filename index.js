function moverBoton(){
    const btnNo = document.getElementById('btnNo');
    // Calculamos posiciones aleatorias
    const x = Math.random() * (window.innerWidth - btnNo.offsetWidth);
    const y = Math.random() * (window.innerHeight - btnNo.offsetHeight);


    btnNo.style.left = x + "px";
    btnNo.style.top = y + "px";
}


function aceptar(){
    document.getElementById("contenidoPrincipal").style.display = "none"; //se utiliza none para que no se muestre el contenido principal
    document.getElementById("mensajeFinal").style.display = "block"; //se utiliza block para que se muestre
}
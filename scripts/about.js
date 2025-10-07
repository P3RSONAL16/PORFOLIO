document.addEventListener("DOMContentLoaded", () => {
    const aboutLink = document.querySelectorAll(".aboutLink");

    const screen = document.getElementById("screen");
    const closeScreen = screen.querySelector(".close");

    const footer = document.querySelector("footer");
    const header = document.querySelector("header");


    // Mostrar la ventana cuando se haga clic en el enlace "ABOUT"
    aboutLink.forEach(aboutLink => {
        aboutLink.addEventListener("click", (event) => {
            // Evita la navegacion por defecto
            event.preventDefault();

            screen.style.display = "block";
    
            // Mover el footer hacia arriba dinamicamente usando altura de la pantalla y el header
            footer.style.transform = `translateY(-${window.innerHeight - header.offsetHeight - 160}px)`;
            
            footer.style.zIndex = "101";
            header.style.display = "none";
        });
    });
    

    // Cerrar la ventana cuando se haga clic en la "X".
    closeScreen.addEventListener("click", () => {
        screen.style.display = "none";

        // llevar el footer a su lugar de origen.
        footer.style.transform = "translateY(0)";
        //El header se vuele a ocultar
        header.style.display = "block";
    });

});
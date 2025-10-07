document.addEventListener("DOMContentLoaded", () => {
    const contactLink = document.querySelectorAll(".contactLink");

    const screen1 = document.getElementById("screen1");
    const close1 = screen1.querySelector(".close1");

    const footer = document.querySelector("footer");
    const header = document.querySelector("header");

    // Mostrar la ventana cuando se haga clic en el enlace "ABOUT"
    contactLink.forEach(contactLink => {
        contactLink.addEventListener("click", (event) => {
            // Evita la navegacion por defecto
            event.preventDefault();
            screen1.style.display = "block";
    
            // Mover el footer hacia arriba dinamicamente usando altura de la pantalla y el header
            footer.style.transform = `translateY(-${window.innerHeight - header.offsetHeight - 160}px)`;
            
            footer.style.zIndex = "101";
            header.style.display = "none";
        });
    });

    // Cerrar la ventana cuando se haga clic en la "X".
    close1.addEventListener("click", () => {
        screen1.style.display = "none";
        
        // llevar el footer a su lugar de origen.
        footer.style.transform = "translateY(0)";
        //El header se vuele a ocultar
        header.style.display = "block";
    });

});
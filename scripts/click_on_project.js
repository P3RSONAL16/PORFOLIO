document.addEventListener("DOMContentLoaded", () => {
    const link_page = document.querySelectorAll("#link_page");
    const transitionPage = document.querySelector(".viewport-perspective");
    const body = document.querySelector("body");

    link_page.forEach(link => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            // Encuentra el contenedor relacionado con el enlace clicado
            const link_animation = link.closest(".project");
            // PROBAR
            link_animation.style.transform = "rotateY(-5deg) translateZ(0) translateX(-30px)";
            
            //Animacion para desplazar y ocultar la pagina
            setTimeout(() => {
                //Animacion de desplazamiento
                transitionPage.style.transform = "translateY(900px)";
                transitionPage.style.opacity = "0";
                transitionPage.style.transition = "2s";
                body.style.opacity = "0";
                body.style.transition = "2s";
                body.style.overflowY = "hidden";
                
                // Espera a que termine la animación y luego navega a la página
                setTimeout(() => {
                    window.location.href = link.getAttribute("href");
                }, 1400);

            }, 600);

        });
    });

});
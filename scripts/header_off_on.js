document.addEventListener("DOMContentLoaded", () => {
  let lastScrollTop = 0;
  let scrollDownCount = 0; // Contador de desplazamientos hacia abajo

  const targetDiv = document.querySelector(".viewport-perspective");
  const header = document.querySelector("header");
  const footer = document.querySelector("footer");
  
  const titleProyect = document.querySelector(".projectTitle");
          

  targetDiv.addEventListener("scroll", () => {
    const currentScroll = targetDiv.scrollTop;

    // Si estamos desplazándonos hacia abajo en el div
    if (currentScroll > lastScrollTop) {
      scrollDownCount++; // Incrementar el contador de scroll hacia abajo

      if (scrollDownCount >= 2) {
        if (header) header.style.transform = "translateY(-100%)"; // Ocultar el header

        //El titulo del proyecto se translado un poco
        if (titleProyect) titleProyect.style.transform = "translateY(30%)";

        // Desplazar el footer hacia arriba
        if (scrollDownCount >= 100) {
          if (footer && header) {
            footer.style.transform = `translateY(-${window.innerHeight - header.offsetHeight - 160}px)`;
          }
        }
      }
    } else if (currentScroll < lastScrollTop) {
      // Si estamos desplazándonos hacia arriba
      if (header) header.style.transform = "translateY(0)"; // Mostrar el header

      //El titulo del proyecto se translada por defecto
      if (titleProyect) titleProyect.style.transform = "translateY(0%)";
      scrollDownCount = 0; // Reiniciar el contador
    }

    // Verificar si estamos en la parte superior del scroll
    if (currentScroll === 0) {
      if (footer) footer.style.transform = "translateY(0)"; // Restaurar el footer a su posición original
    }

    // Actualizar el último scroll del div
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
  });
});
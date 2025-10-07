// Evento para controlar el cambio de modo de color
document.addEventListener("DOMContentLoaded", function() {
    const body = document.body;
    const Button = document.getElementById('colorModeButton');
    let modeIndex = 0; // 0: Black, 1: White, 2: Purple

    // Aplicar el modo inicial
    function applyMode(index) {
        body.classList.remove('black-mode', 'white-mode', 'purple-mode');

        if (index === 0) {
            body.classList.add('black-mode');
            Button.style.backgroundColor = 'white';
        } else if (index === 1) {
            body.classList.add('white-mode');
            Button.style.backgroundColor = 'purple';
        } else if (index === 2) {
            body.classList.add('purple-mode');
            Button.style.backgroundColor = 'black';
        }
    }

    // Aplicar el estado inicial
    applyMode(modeIndex);

    // Agregar evento al botón para cambiar el modo
    Button.addEventListener('click', () => {
        modeIndex = (modeIndex + 1) % 3; // Cambiar índice del modo
        applyMode(modeIndex);
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const toggleIcons = document.getElementById("iconButton");
    const socialMedia = document.querySelector(".social-media");

    toggleIcons.addEventListener("click", () => {
        socialMedia.classList.toggle("active");
    });
});
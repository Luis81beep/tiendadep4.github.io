// Seleccionamos elementos
const btnHamburger = document.querySelector('.hamburger');
const menu = document.querySelector('.menu');

btnHamburger.addEventListener('click', () => {
    const isOpen = btnHamburger.classList.toggle('active');
    menu.classList.toggle('active');

    // Accesibilidad: actualizamos atributos ARIA
    btnHamburger.setAttribute('aria-expanded', isOpen);
    menu.setAttribute('aria-hidden', !isOpen);
});


document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", (e) => {
        // Evita que el click en el botón rompa la animación
        if (e.target.tagName.toLowerCase() !== "button" && e.target.tagName.toLowerCase() !== "img") {
            const url = card.getAttribute("data-url");
            window.location.href = url;
        }
    });

    // Redirección desde el botón
    card.querySelector("button").addEventListener("click", () => {
        const url = card.getAttribute("data-url");
        window.location.href = url;
    });
});
// Esta es la función de JavaScript
function mostrarMensaje() {
    alert("Has añadido un artículo");
}
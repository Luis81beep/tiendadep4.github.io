// Seleccionamos elementos
const btnHamburger = document.querySelector('.hamburger');
const menu = document.querySelector('.menu');
SSS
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

document.getElementById('botonAnadir').addEventListener('click', function() {
    const mensaje = document.getElementById('mensaje');
    mensaje.style.display = 'block'; // Muestra el mensaje

    // Un pequeño retraso para que la animación de opacidad se vea
    setTimeout(() => {
        mensaje.style.opacity = '1';
    }, 10);

    // Oculta el mensaje después de 3 segundos
    setTimeout(() => {
        mensaje.style.opacity = '0';
        // Espera a que la animación termine antes de ocultarlo completamente
        setTimeout(() => {
            mensaje.style.display = 'none';
        }, 500);
    }, 3000); // El mensaje será visible por 3 segundos
});
// Esta es la función de JavaScript
function mostrarMensaje() {
    alert("Has añadido un artículo");
}
document.getElementById('boton-accion').addEventListener('click', function() {
    const mensaje = document.getElementById('mensaje');

    // 1. Muestra el mensaje con una transición
    mensaje.style.display = 'block';
    setTimeout(() => {
        mensaje.style.opacity = '1';
    }, 10); // Pequeño retraso para que la animación de opacidad se aplique

    // 2. Oculta el mensaje después de 5 segundos
    setTimeout(() => {
        mensaje.style.opacity = '0';
        setTimeout(() => {
            mensaje.style.display = 'none';
        }, 500); // Espera a que la animación de opacidad termine
    }, 5000); // El mensaje estará visible por 5 segundos
});
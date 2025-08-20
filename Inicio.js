// HEADER SCROLL
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
});

// MOBILE NAV TOGGLE
const hamburger = document.getElementById('hamburger');
const navList = document.getElementById('navList');
hamburger.addEventListener('click', () => {
    navList.classList.toggle('show');
});

// SEARCH BAR TOGGLE
const btnSearch = document.getElementById('btnSearch');
const searchBar = document.getElementById('searchBar');
btnSearch.addEventListener('click', () => {
    searchBar.classList.toggle('show');
});

// SLIDER
let slides = document.querySelectorAll('.slide');
let idx = 0;
const total = slides.length;
const showSlide = i => {
    slides.forEach(s => s.classList.remove('active'));
    slides[i].classList.add('active');
};
document.getElementById('nextBtn').addEventListener('click', () => {
    idx = (idx + 1) % total;
    showSlide(idx);
});
document.getElementById('prevBtn').addEventListener('click', () => {
    idx = (idx - 1 + total) % total;
    showSlide(idx);
});
setInterval(() => {
    idx = (idx + 1) % total;
    showSlide(idx);
}, 5000);

// REVEAL ON SCROLL
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            obs.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });
reveals.forEach(el => observer.observe(el));

// ADD TO CART ALERT
document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Producto agregado al carrito 🛒');
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const carouselWrapper = document.getElementById('carouselWrapper');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const carouselDots = document.getElementById('carouselDots');
    const items = document.querySelectorAll('.carousel-item');
    const totalItems = items.length;
    let currentIndex = 0;

    // Función para actualizar la posición del carrusel
    function updateCarousel() {
        const offset = -currentIndex * 100; // Mueve el 100% por cada ítem
        carouselWrapper.style.transform = `translateX(${offset}%)`;
        updateDots();
    }

    // Función para actualizar los puntos de navegación
    function updateDots() {
        carouselDots.innerHTML = ''; // Limpiar puntos existentes
        for (let i = 0; i < totalItems; i++) {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (i === currentIndex) {
                dot.classList.add('active');
            }
            dot.addEventListener('click', () => {
                currentIndex = i;
                updateCarousel();
            });
            carouselDots.appendChild(dot);
        }
    }

    // Event listener para el botón "Anterior"
    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex > 0) ? currentIndex - 1 : totalItems - 1; // Vuelve al final si está al principio
        updateCarousel();
    });

    // Event listener para el botón "Siguiente"
    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex < totalItems - 1) ? currentIndex + 1 : 0; // Vuelve al principio si está al final
        updateCarousel();
    });

    // Inicializar el carrusel y los puntos al cargar la página
    updateCarousel();
});
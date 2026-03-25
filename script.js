// Bouton réservation
const btnTickets = document.getElementById("btnTickets");
if (btnTickets) {
    btnTickets.addEventListener("click", () => {
        alert("Redirection vers la billetterie !");
    });
}

// Smooth scroll pour les liens du menu
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Apparition des sections lors du scroll
const sections = document.querySelectorAll('.section');
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.18
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            sectionObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

sections.forEach(section => {
    sectionObserver.observe(section);
});

// Carrousel automatique
const carouselSlides = document.querySelectorAll('.carousel-slide');
let currentSlide = 0;

if (carouselSlides.length > 0) {
    carouselSlides[0].classList.add('active');

    setInterval(() => {
        const previousSlide = currentSlide;
        carouselSlides[previousSlide].classList.add('inactive');
        carouselSlides[previousSlide].classList.remove('active');
        
        currentSlide = (currentSlide + 1) % carouselSlides.length;
        carouselSlides[currentSlide].classList.add('active');
        
        setTimeout(() => {
            carouselSlides[previousSlide].classList.remove('inactive');
        }, 800); // Durée de l'animation
    }, 3000);
}

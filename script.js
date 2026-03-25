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

// --- Traduction FR/EN ---
const translations = {
  fr: {
    navExperience: "Experience",
    navGalerie: "Galerie",
    navActivites: "Activités",
    navInfos: "Infos",
    navAvis: "Avis",
    btnTickets: "Réserver",
    btnDiscover: "Découvrir",
    heroBadge: "Paris - Montreuil Expo",
    experienceTitle: "Un événement unique",
    experienceText: "Plus de 6 millions de briques LEGO, scènes emblématiques, dinosaures animés et installations immersives. Visite guidée, atelier interactif, zone photo et spectacle nocturne.",
    experienceText2: "Cette année 2027, The Brickman fait son grand retour à Paris Montreuil Expo pour une nouvelle exposition LEGO dédiée à l’univers Jurassic World !",
    galleryItem1Title: "Animatronics",
    galleryItem1Text: "Rencontrez des dinosaures qui bougent et rugissent.",
    galleryItem2Title: "Parcours VR",
    galleryItem2Text: "Explorez l’ile en réalité augmentée.",
    galleryItem3Title: "Ateliers créatifs",
    galleryItem3Text: "Créez votre propre dinosaure en briques.",
    activitiesTitle: "Activités",
    activity1Title: "Expédition jurassique",
    activity1Text: "Partez à la découverte des dinosaures dans un parcours immersif.",
    activity2Title: "Construction collaborative",
    activity2Text: "Créez ensemble des structures LEGO géantes.",
    activity3Title: "Chasse aux fossiles",
    activity3Text: "Trouvez et assemblez des fossiles virtuels.",
    activity4Title: "Scénarios LEGO",
    activity4Text: "Recréez vos scènes préférées du film.",
    infosTitle: "Infos pratiques",
    infoDateTitle: "Date",
    infoDateText: "Janvier - Mai 2027",
    infoLocationTitle: "Lieu",
    infoLocationText: "Parc des Expositions de Montreuil",
    infoDurationTitle: "Durée",
    infoDurationText: "1h - 2h selon activités",
    infoTicketTitle: "Billetterie",
    infoTicketText: "En ligne et sur place",
    carouselTitle: "L'exposition de 2026",
    avisTitle: "Avis",
    review1: "\"Découvert grace à des proches, je reviendrais surement!\"",
    review2: "\"Super lieu, activités variées. Un régal pour les enfants!\"",
    review3: "\"Fantastique expérience, les dinosaures sont incroyables!\"",
    review4: "\"Très bien organisé, mais un peu cher.\"",
    review5: "\"Mes enfants ont adoré, on reviendra!\"",
    review6: "\"Expérience inoubliable, bravo à l'équipe!\"",
    participantsTitle: "Participants",
    participantRole1: "Interviewer",
    participantRole2: "Photographe",
    participantRole3: "Graphiste",
    participantRole4: "Web developer",
    participantRole5: "Chef de projet",
    footerText: "© 2027 Expo Jurassic World LEGO"
  },
  en: {
    navExperience: "Experience",
    navGalerie: "Gallery",
    navActivites: "Activities",
    navInfos: "Info",
    navAvis: "Reviews",
    btnTickets: "Book now",
    btnDiscover: "Discover",
    heroBadge: "Paris - Montreuil Expo",
    experienceTitle: "A unique event",
    experienceText: "Over 6 million LEGO bricks, iconic scenes, animated dinosaurs and immersive installations. Guided tour, interactive workshop, photo zone and night show.",
    experienceText2: "In 2027, The Brickman returns to Paris Montreuil Expo with a new LEGO Jurassic World exhibition!",
    galleryItem1Title: "Animatronics",
    galleryItem1Text: "Meet dinosaurs that move and roar.",
    galleryItem2Title: "VR trail",
    galleryItem2Text: "Explore the island with augmented reality.",
    galleryItem3Title: "Creative workshops",
    galleryItem3Text: "Build your own dinosaur from bricks.",
    activitiesTitle: "Activities",
    activity1Title: "Jurassic exposition",
    activity1Text: "Discover dinosaurs in an immersive trail.",
    activity2Title: "Collaborative build",
    activity2Text: "Build giant LEGO structures together.",
    activity3Title: "Fossil hunt",
    activity3Text: "Find and assemble virtual fossils.",
    activity4Title: "LEGO scenarios",
    activity4Text: "Recreate your favorite movie scenes.",
    infosTitle: "Practical info",
    infoDateTitle: "Date",
    infoDateText: "January - May 2027",
    infoLocationTitle: "Location",
    infoLocationText: "Montreuil Exposition Center",
    infoDurationTitle: "Duration",
    infoDurationText: "1-2 hours depending on activities",
    infoTicketTitle: "Tickets",
    infoTicketText: "Online and on-site",
    carouselTitle: "The 2026 exposition",
    avisTitle: "Reviews",
    review1: "\"Discovered through friends, I will probably come back!\"",
    review2: "\"Great place, varied activities. Kids love it!\"",
    review3: "\"Fantastic experience, the dinosaurs are incredible!\"",
    review4: "Very well organized, but a bit expensive.",
    review5: "My kids loved it, we will come back!",
    review6: "Unforgettable experience, congrats to the team!",
    participantsTitle: "Participants",
    participantRole1: "Interviewer",
    participantRole2: "Photographer",
    participantRole3: "Graphic designer",
    participantRole4: "Web developer",
    participantRole5: "Project manager",
    footerText: "© 2027 Jurassic World LEGO Expo"
  }
};

const translationMapping = {
  navExperience: "nav-experience",
  navGalerie: "nav-galerie",
  navActivites: "nav-activites",
  navInfos: "nav-infos",
  navAvis: "nav-avis",
  btnTickets: "btnTickets",
  btnDiscover: "btnDiscover",
  heroBadge: "hero-badge",
  experienceTitle: "experience-title",
  experienceText: "experience-text",
  experienceText2: "experience-text2",
  galleryItem1Title: "gallery-item-1-title",
  galleryItem1Text: "gallery-item-1-text",
  galleryItem2Title: "gallery-item-2-title",
  galleryItem2Text: "gallery-item-2-text",
  galleryItem3Title: "gallery-item-3-title",
  galleryItem3Text: "gallery-item-3-text",
  activitiesTitle: "activities-title",
  activity1Title: "activity-1-title",
  activity1Text: "activity-1-text",
  activity2Title: "activity-2-title",
  activity2Text: "activity-2-text",
  activity3Title: "activity-3-title",
  activity3Text: "activity-3-text",
  activity4Title: "activity-4-title",
  activity4Text: "activity-4-text",
  infosTitle: "infos-title",
  infoDateTitle: "info-date-title",
  infoDateText: "info-date-text",
  infoLocationTitle: "info-location-title",
  infoLocationText: "info-location-text",
  infoDurationTitle: "info-duration-title",
  infoDurationText: "info-duration-text",
  infoTicketTitle: "info-ticket-title",
  infoTicketText: "info-ticket-text",
  carouselTitle: "carousel-title",
  avisTitle: "avis-title",
  review1: "review-1",
  review2: "review-2",
  review3: "review-3",
  review4: "review-4",
  review5: "review-5",
  review6: "review-6",
  participantRole1: "participant-role-1",
  participantRole2: "participant-role-2",
  participantRole3: "participant-role-3",
  participantRole4: "participant-role-4",
  participantRole5: "participant-role-5",
  participantsTitle: "participants-title",
  footerText: "footer-text"
};

function applyLanguage(lang) {
  const selected = translations[lang] || translations.fr;
  Object.entries(translationMapping).forEach(([key, id]) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.textContent = selected[key] || element.textContent;
  });

  document.documentElement.lang = lang;
  document.getElementById("lang-fr").classList.toggle("active", lang === "fr");
  document.getElementById("lang-en").classList.toggle("active", lang === "en");
}

function setLanguage(lang) {
  if (lang !== "fr" && lang !== "en") return;
  applyLanguage(lang);
  localStorage.setItem("siteLanguage", lang);
}

function initLanguageSwitcher() {
  const btnFr = document.getElementById("lang-fr");
  const btnEn = document.getElementById("lang-en");

  if (btnFr) btnFr.addEventListener("click", () => setLanguage("fr"));
  if (btnEn) btnEn.addEventListener("click", () => setLanguage("en"));

  const saved = localStorage.getItem("siteLanguage");
  const defaultLang = saved || "fr";
  setLanguage(defaultLang);
}

window.addEventListener("DOMContentLoaded", () => {
  initLanguageSwitcher();
  initCircleCursor();
});

function initCircleCursor() {
  const cursorImages = [
    "Images/lego.png"
  ];

  const dotCount = 5;
  const dots = [];
  const positions = Array.from({ length: dotCount }, () => ({ x: window.innerWidth / 2, y: window.innerHeight / 2 }));
  const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

  for (let i = 0; i < dotCount; i++) {
    const dot = document.createElement("div");
    dot.className = "circle";
    dot.style.backgroundImage = `url(${cursorImages[0]})`;
    dot.style.width = "30px";
    dot.style.height = "30px";
    dot.style.opacity = "1";
    document.body.appendChild(dot);
    dots.push(dot);
  }

  window.addEventListener("mousemove", (event) => {
    target.x = event.clientX;
    target.y = event.clientY;
  });

  window.addEventListener("resize", () => {
    const x = window.innerWidth / 2;
    const y = window.innerHeight / 2;
    for (let pos of positions) {
      pos.x = x;
      pos.y = y;
    }
    target.x = x;
    target.y = y;
  });

  function animate() {
    let nextX = target.x;
    let nextY = target.y;

    dots.forEach((dot, index) => {
      const speed = index === 0 ? 0.1 : 0.3;
      positions[index].x += (nextX - positions[index].x) * speed;
      positions[index].y += (nextY - positions[index].y) * speed;
      dot.style.left = `${positions[index].x}px`;
      dot.style.top = `${positions[index].y}px`;

      nextX = positions[index].x;
      nextY = positions[index].y;
    });

    requestAnimationFrame(animate);
  }

  animate();
}


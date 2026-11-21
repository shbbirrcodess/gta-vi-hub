
// ===== GTA VI HUB JAVASCRIPT =====

// Select all news cards
const cards = document.querySelectorAll(".news-card");

// Select hero content
const hero = document.querySelector(".hero-content");

// Reveal animation
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

// Apply animation to news cards
cards.forEach((card) => {

    card.classList.add("reveal");

    observer.observe(card);

});

// Apply animation to hero
if (hero) {
    hero.classList.add("reveal");
    observer.observe(hero);
}

console.log("GTA VI HUB is running!");

// ===== MOBILE NAVIGATION MENU =====

const menuToggle = document.querySelector("#menu-toggle");
const navbar = document.querySelector(".navbar");
if (menuToggle && navbar) {
menuToggle.addEventListener("click", () => {

    navbar.classList.toggle("active");

    const isOpen = navbar.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

})};
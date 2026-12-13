// =================================
// NEXORA - JAVASCRIPT
// =================================


// 1. Dynamic Copyright Year

const yearElement = document.getElementById("current-year");

yearElement.textContent = new Date().getFullYear();


// 2. Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    ".about, .service-card, .portfolio-card, .contact"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    observer.observe(element);
});


// 3. Back to Top Button

const backToTopButton = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        backToTopButton.classList.add("show");

    } else {

        backToTopButton.classList.remove("show");

    }

});

backToTopButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
// =================================
// 4. CONTACT FORM VALIDATION
// =================================

const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {

        formStatus.textContent = "Please complete all fields.";

        return;

    }

    formStatus.textContent =
        "Thank you! Your inquiry has passed validation.";

    contactForm.reset();

});
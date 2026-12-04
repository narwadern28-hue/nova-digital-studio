// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// Close mobile menu after clicking a link
document.querySelectorAll("#nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});

// Smooth reveal animations
const revealElements = document.querySelectorAll(
    ".service-card, .project-card, .intro h2, .contact h2"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});

// NOVA Contact Form
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const submitButton = contactForm.querySelector('button[type="submit"]');
        const status = document.createElement("p");

        status.className = "form-status";
        status.setAttribute("role", "status");

        const existingStatus = contactForm.querySelector(".form-status");
        if (existingStatus) existingStatus.remove();

        contactForm.appendChild(status);

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        const scriptURL = "https://script.google.com/macros/s/AKfycbx7n9IM8x8uX67P6aclcjg3s7N7kpaKy1R1tfnMoA1XxmDAw87UChQcgs0XLI7W_9573w/exec";

        try {
            await fetch(scriptURL, {
                method: "POST",
                mode: "no-cors",
                body: new URLSearchParams(new FormData(contactForm))
            });

            status.textContent = "Thank you! Your enquiry has been submitted.";
            contactForm.reset();

        } catch (error) {
            status.textContent = "Something went wrong. Please try again.";
        }

        submitButton.disabled = false;
        submitButton.textContent = "Send Enquiry";
    });
}

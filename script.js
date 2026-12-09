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

// Hero glow follows the pointer
const hero = document.querySelector(".hero");

if (hero) {
    document.addEventListener("pointermove", (event) => {
        const rect = hero.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        hero.style.setProperty("--mouse-x", `${x}px`);
        hero.style.setProperty("--mouse-y", `${y}px`);
    });
}

// NOVA Formspree Contact Form
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    Accept: "application/json"
                }
            });

            if (!response.ok) {
                throw new Error("Submission failed");
            }

            contactForm.innerHTML = `
                <div class="success-message">
                    <div class="success-icon">✓</div>
                    <h2>Thank You!</h2>
                    <p>Your enquiry has been received.</p>
                    <p>Our team will review your message and get back to you soon.</p>
                    <span>NOVA · CREATIVE THINKING. DIGITAL EXCELLENCE.</span>
                </div>
            `;

        } catch (error) {
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
            alert("Something went wrong. Please try again.");
        }
    });
}

const contactForm = document.getElementById("contact-form");
const message = document.getElementById("message");

if (contactForm && message) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        message.textContent =
            "Thank you! Your demonstration enquiry has been received. No message was actually sent.";

        this.reset();
    });
}

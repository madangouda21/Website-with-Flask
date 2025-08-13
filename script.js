document.addEventListener("DOMContentLoaded", () => {
    console.log("Portfolio website loaded successfully!");

    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            // This is just a front-end confirmation, the Flask app
            // will handle the actual form submission and redirect.
            formStatus.innerHTML = "Sending...";
        });
    }
});
// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Smooth scrolling for anchor links (if needed)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// EmailJS integration for contact forms
(function() {
    // Initialize EmailJS with your public key
    emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your actual public key from EmailJS
})();

// Handle contact form submission
const contactForms = document.querySelectorAll('.contact-form form');
contactForms.forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Send the form data via EmailJS
        emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this) // Replace with your service and template IDs
            .then(function(response) {
                alert('Thank you! Your message has been sent successfully.');
                form.reset();
            }, function(error) {
                alert('Sorry, there was an error sending your message. Please try again later.');
                console.error('EmailJS error:', error);
            });
    });
});
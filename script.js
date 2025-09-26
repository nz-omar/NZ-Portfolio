// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Basic form validation (client-side check before mailto)
document.getElementById('contactForm').addEventListener('submit', function(e) {
    const name = document.querySelector('input[name="name"]').value.trim
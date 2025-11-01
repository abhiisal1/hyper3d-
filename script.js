document.addEventListener('DOMContentLoaded', () => {

    // ======== THEME SWITCHER LOGIC ========
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // 1. Check for saved theme in localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    }

    // 2. Add click event to the toggle button
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');

        // 3. Save the new preference to localStorage
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });


    // ======== STICKY HEADER ON SCROLL ========
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });


    // ======== CONTACT FORM HANDLING (Client-Side) ========
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop the form from submitting normally

        // For now, we'll just log the data and show an alert.
        // To deploy, just add 'data-netlify="true"' to the <form> tag in your HTML.
        // Netlify will handle the rest!
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;

        console.log('Form Submitted!');
        console.log('Name:', name);
        console.log('Email:', email);

        alert(`Thank you, ${name}! Your message has been sent. We'll be in touch soon.`);
        
        // Clear the form
        contactForm.reset();
    });

});
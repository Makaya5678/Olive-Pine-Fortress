// Footer coloring

tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        'forest': '#1a3d2b',
                        'leaf': '#b8e08a',
                        'ivory': '#fdf8f0',
                        'amber': '#f5c842',
                        'teal': '#e1f5ee',
                        'charcoal': '#1a1a1a',
                    },
                    fontFamily: {
                        'sans': ['Poppins', 'sans-serif'],
                        'serif': ['Poppins', 'sans-serif'],
                    }
                }
            }
        }

// For Hero Section and other sections to reveal accurately

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, revealOptions);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 100) { current = section.getAttribute('id'); }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) { link.classList.add('active'); }
    });
});

// For footer Configurations

// Initialize Lucide Icons (For UI icons)
lucide.createIcons();

// Email Form Submission Handler
const emailForm = document.getElementById('emailForm');
const emailInput = document.getElementById('emailInput');

emailForm.addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent page refresh

    const email = emailInput.value;
    if (email) {
        // Visual feedback for submission
        emailInput.value = '';
        emailInput.placeholder = 'Thank you for subscribing!';
        emailInput.classList.add('border-leaf', 'text-leaf');

        // Reset placeholder after 3 seconds
        setTimeout(() => {
            emailInput.placeholder = 'Enter your email address';
            emailInput.classList.remove('border-leaf', 'text-leaf');
        }, 3000);
    }
});

//For Hamburger Menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu = document.getElementById('closeMenu');

// Open
hamburger.addEventListener('click', () => {
    mobileMenu.classList.remove('opacity-0', 'pointer-events-none');
    mobileMenu.classList.add('opacity-100');
    document.body.style.overflow = 'hidden';
});

// Close via ✕
closeMenu.addEventListener('click', () => {
    mobileMenu.classList.add('opacity-0', 'pointer-events-none');
    mobileMenu.classList.remove('opacity-100');
    document.body.style.overflow = '';
});

// Close when any link is tapped
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('opacity-0', 'pointer-events-none');
        mobileMenu.classList.remove('opacity-100');
        document.body.style.overflow = '';
    });
});

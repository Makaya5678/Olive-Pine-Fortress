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

// For all Reveals and Footer Configurations
lucide.createIcons();

// Email Form Submission Handler
const emailForm = document.getElementById('emailForm');
const emailInput = document.getElementById('emailInput');

emailForm.addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent page refresh

    const email = emailInput.value;
    if (email) {
        // Visual feedback
        emailInput.value = '';
        emailInput.placeholder = '✔️ Successfully subscribed!';
        emailInput.classList.add('border-leaf', 'text-leaf');

        // Reset placeholder after 3 seconds
        setTimeout(() => {
            emailInput.placeholder = 'Enter your email address';
            emailInput.classList.remove('border-leaf', 'text-leaf');
        }, 3000);
    }
});

// THE TRIGGER: This looks for "reveal" classes and adds "active"
const observerOptions = {
    threshold: 0.15 // Triggers when 15% of the element is visible
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Optional: stop observing after it animates so it doesn't repeat
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply to all elements with the "reveal" class
document.querySelectorAll('.reveal').forEach((el) => {
    observer.observe(el);
});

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

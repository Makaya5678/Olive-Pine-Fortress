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


// For footer Lucide Icons

lucide.createIcons();

// Pill Button Toggle Logic
const pillBtns = document.querySelectorAll('.pill-btn');
pillBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all other buttons in the group
        pillBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
    });
});

// Form Submission Logic
const contactForm = document.getElementById('contactForm');
const formContainer = document.getElementById('formContainer');
const successMessage = document.getElementById('successMessage');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent actual submission

    // Hide the form and show the success message
    formContainer.classList.add('hidden');
    successMessage.classList.remove('hidden');

    // Re-initialize Lucide icons for the success message SVG
    lucide.createIcons();
});

// For Hamburger Menu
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

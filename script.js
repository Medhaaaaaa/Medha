// Initialize Feather Icons
feather.replace();

// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile Menu Toggle Logic
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = mobileBtn.querySelector('i');

// Toggle Menu
mobileBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    if (isHidden) {
    mobileMenu.classList.remove('hidden');
    // Change icon to 'x' using Feather API
    menuIcon.setAttribute('data-feather', 'x');
    feather.replace();
    } else {
    mobileMenu.classList.add('hidden');
    // Change icon back to 'menu'
    menuIcon.setAttribute('data-feather', 'menu');
    feather.replace();
    }
});

// Close mobile menu when clicking a link
const mobileLinks = document.querySelectorAll('.mobile-link');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuIcon.setAttribute('data-feather', 'menu');
    feather.replace();
    });
});

// Logo Click Logic
const logoBtn = document.getElementById('logo-btn');
if (logoBtn) {
    logoBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.hash = '#home';
    // Close menu if open
    if (!mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
        menuIcon.setAttribute('data-feather', 'menu');
        feather.replace();
    }
    });
}

// Contact Form Logic
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Native HTML5 validation check for required fields
    if (!this.checkValidity()) {
        return;
    }

    const btn = this.querySelector('button[type="submit"]');
    const originalContent = btn.innerHTML;
    
    // Update button to success state
    btn.innerHTML = '<i data-feather="check-circle" class="w-5 h-5"></i> Message Sent Successfully';
    btn.classList.remove('bg-indigo-600', 'hover:bg-indigo-500', 'shadow-indigo-600/20', 'hover:shadow-indigo-500/30');
    btn.classList.add('bg-emerald-600', 'hover:bg-emerald-500', 'shadow-emerald-600/20', 'hover:shadow-emerald-500/30', 'cursor-not-allowed');
    btn.disabled = true;
    feather.replace();
    
    // Reset form and button after 3 seconds
    setTimeout(() => {
        btn.innerHTML = originalContent;
        btn.classList.add('bg-indigo-600', 'hover:bg-indigo-500', 'shadow-indigo-600/20', 'hover:shadow-indigo-500/30');
        btn.classList.remove('bg-emerald-600', 'hover:bg-emerald-500', 'shadow-emerald-600/20', 'hover:shadow-emerald-500/30', 'cursor-not-allowed');
        btn.disabled = false;
        feather.replace();
        contactForm.reset();
    }, 3000);
    });
}

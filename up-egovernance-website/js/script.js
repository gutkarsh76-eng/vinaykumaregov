// ===== Mobile Menu Toggle =====
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// ===== Active Navigation Link =====
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ===== Smooth Scroll Function =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===== Login Modal =====
const loginModal = document.getElementById('loginModal');

function openLoginModal() {
    loginModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLoginModal() {
    loginModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
loginModal?.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        closeLoginModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && loginModal.classList.contains('active')) {
        closeLoginModal();
    }
});

// ===== Statistics Counter Animation =====
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start).toLocaleString();
        }
    }, 16);
}

// Intersection Observer for counter animation
const statNumbers = document.querySelectorAll('.stat-number');
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            const target = parseInt(entry.target.getAttribute('data-target'));
            animateCounter(entry.target, target);
            entry.target.classList.add('counted');
        }
    });
}, observerOptions);

statNumbers.forEach(stat => statObserver.observe(stat));

// ===== Contact Form Submission =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(contactForm);
        
        // Show success message (in production, this would send to server)
        alert('Thank you for your message! We will get back to you soon.');
        
        // Reset form
        contactForm.reset();
    });
}

// ===== Language Selector =====
const languageSelect = document.getElementById('languageSelect');

if (languageSelect) {
    languageSelect.addEventListener('change', (e) => {
        const selectedLanguage = e.target.value;
        // In production, this would trigger language change
        console.log('Language changed to:', selectedLanguage);
        
        // You can implement actual language switching here
        // For example, reload with lang parameter or use i18n library
    });
}

// ===== Quick Service Cards Click =====
const quickServiceCards = document.querySelectorAll('.quick-service-card');

quickServiceCards.forEach(card => {
    card.addEventListener('click', () => {
        // In production, navigate to specific service page
        const serviceName = card.querySelector('h3').textContent;
        console.log('Service clicked:', serviceName);
        alert(`Redirecting to ${serviceName} service...`);
    });
});

// ===== Service Cards Click =====
const serviceButtons = document.querySelectorAll('.service-card .btn');

serviceButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const serviceName = button.closest('.service-card').querySelector('h3').textContent;
        alert(`Opening ${serviceName}...`);
    });
});

// ===== Department Cards Click =====
const departmentCards = document.querySelectorAll('.department-card');

departmentCards.forEach(card => {
    card.addEventListener('click', () => {
        const deptName = card.querySelector('h3').textContent;
        alert(`Redirecting to ${deptName}...`);
    });
});

// ===== Scheme Cards Click =====
const schemeButtons = document.querySelectorAll('.scheme-card .btn');

schemeButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const schemeName = button.closest('.scheme-card').querySelector('h3').textContent;
        alert(`Opening ${schemeName} details...`);
    });
});

// ===== Newsletter Form =====
const newsletterForm = document.querySelector('.newsletter form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        alert(`Thank you for subscribing with ${email}!`);
        newsletterForm.reset();
    });
}

// ===== Scroll to Top on Page Load =====
window.addEventListener('load', () => {
    window.scrollTo(0, 0);
});

// ===== Add animation on scroll for cards =====
const observeElements = document.querySelectorAll('.service-card, .department-card, .scheme-card');

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, { threshold: 0.1 });

observeElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    cardObserver.observe(element);
});

// ===== Header Scroll Effect =====
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
    
    lastScroll = currentScroll;
});

// ===== Login Form Type Toggle =====
const loginTypeRadios = document.querySelectorAll('input[name="loginType"]');

loginTypeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        const inputField = e.target.closest('form').querySelector('input[type="text"]');
        if (e.target.value === 'mobile') {
            inputField.placeholder = 'Enter Mobile Number';
            inputField.type = 'tel';
        } else {
            inputField.placeholder = 'Enter Email ID';
            inputField.type = 'email';
        }
    });
});

// ===== Search Functionality (if needed) =====
function performSearch(query) {
    console.log('Searching for:', query);
    // Implement search logic here
}

// ===== Print friendly =====
window.addEventListener('beforeprint', () => {
    document.body.classList.add('printing');
});

window.addEventListener('afterprint', () => {
    document.body.classList.remove('printing');
});

// ===== Performance: Lazy load images =====
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

console.log('UP e-Governance Portal loaded successfully!');

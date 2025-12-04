/* ========================================
   KLYQ - Main JavaScript File
   Smooth interactions and animations
   ======================================== */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== MOBILE MENU TOGGLE ==========
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }

    // ========== SMOOTH SCROLLING ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== NAVBAR SCROLL EFFECT ==========
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        // Add shadow on scroll
        if (currentScroll > 50) {
            navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.12)';
        } else {
            navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
        }

        lastScroll = currentScroll;
    });

    // ========== INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS ==========
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements that should fade in
    const fadeElements = document.querySelectorAll('.feature-card, .step, .testimonial-card, .service-card, .value-card, .why-item');
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ========== SCROLL TO TOP BUTTON ==========
    createScrollToTopButton();

});

// ========== GIFT RING PAGE FUNCTIONS ==========
function addBalance() {
    alert('Add Balance functionality will be connected to backend.\n\nThis would typically open a payment interface or admin panel to add funds to the ring.');
}

function contactSupport() {
    if (confirm('Would you like to contact KLYQ support?\n\nEmail: info@klyq.se\nPhone: +46 70 782 50 82')) {
        window.location.href = 'contact.html';
    }
}

// ========== ADMIN PAGE FUNCTIONS ==========
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // This is a mockup - no actual authentication
    console.log('Login attempt:', { email, password });

    // Simulate login
    setTimeout(function() {
        document.getElementById('loginSection').style.display = 'none';
        document.getElementById('dashboardSection').style.display = 'block';
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 500);

    return false;
}

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        document.getElementById('dashboardSection').style.display = 'none';
        document.getElementById('loginSection').style.display = 'block';
        
        // Reset form
        document.querySelector('.admin-login-form').reset();
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function handleSearch(event) {
    event.preventDefault();
    
    const ringId = document.getElementById('ringId').value;
    
    if (!ringId) {
        alert('Please enter a Ring ID');
        return false;
    }

    console.log('Searching for Ring ID:', ringId);

    // Simulate search and show ring info card
    setTimeout(function() {
        const ringInfoCard = document.getElementById('ringInfoCard');
        if (ringInfoCard) {
            ringInfoCard.style.display = 'block';
            ringInfoCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }, 500);

    return false;
}

function showBalanceModal(action) {
    const actionText = action === 'add' ? 'Add' : 'Subtract';
    const amount = prompt(`${actionText} Balance\n\nEnter amount in SEK:`);
    
    if (amount && !isNaN(amount) && amount > 0) {
        alert(`${actionText} ${amount} SEK\n\nThis functionality will be connected to backend.\nThe transaction would be processed and recorded.`);
    } else if (amount !== null) {
        alert('Please enter a valid amount');
    }
}

function showTransactions() {
    alert('View All Transactions\n\nThis would open a detailed transaction history view with filtering and export options.\n\nBackend integration required.');
}

function freezeRing() {
    if (confirm('Are you sure you want to freeze this ring?\n\nThe ring will be temporarily disabled and cannot be used until reactivated.')) {
        alert('Ring Frozen\n\nThe ring has been successfully frozen. The balance is secured and the ring cannot be used for transactions.\n\nBackend integration required.');
    }
}

// ========== CONTACT PAGE FUNCTIONS ==========
function handleContactSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Get form values
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        subject: formData.get('subject'),
        message: formData.get('message'),
        newsletter: formData.get('newsletter') ? 'Yes' : 'No'
    };

    console.log('Contact form submitted:', data);

    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.innerHTML;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitButton.disabled = true;

    // Simulate form submission
    setTimeout(function() {
        // Show success message
        const formMessage = document.getElementById('formMessage');
        formMessage.textContent = 'Thank you for your message! We\'ll get back to you within 24 hours.';
        formMessage.className = 'form-message success';
        formMessage.style.display = 'block';

        // Reset form
        form.reset();

        // Reset button
        submitButton.innerHTML = originalButtonText;
        submitButton.disabled = false;

        // Scroll to message
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Hide message after 5 seconds
        setTimeout(function() {
            formMessage.style.display = 'none';
        }, 5000);

    }, 1500);

    return false;
}

// ========== FAQ ACCORDION ==========
function toggleFAQ(button) {
    const answer = button.nextElementSibling;
    const isActive = button.classList.contains('active');

    // Close all FAQs
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.classList.remove('active');
        btn.nextElementSibling.style.maxHeight = null;
    });

    // Open clicked FAQ if it wasn't active
    if (!isActive) {
        button.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
    }
}

// ========== UTILITY FUNCTIONS ==========

// Create scroll to top button
function createScrollToTopButton() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    
    // Add styles
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #D4AF37 0%, #B8962B 100%);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 1.25rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        z-index: 999;
    `;

    document.body.appendChild(scrollBtn);

    // Show/hide button on scroll
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    });

    // Scroll to top on click
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Hover effect
    scrollBtn.addEventListener('mouseenter', function() {
        scrollBtn.style.transform = 'translateY(-5px)';
        scrollBtn.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.3)';
    });

    scrollBtn.addEventListener('mouseleave', function() {
        scrollBtn.style.transform = 'translateY(0)';
        scrollBtn.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.2)';
    });
}

// Animate numbers (for stats)
function animateNumber(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(function() {
        current += increment;
        if (current >= target) {
            element.textContent = Math.round(target);
            clearInterval(timer);
        } else {
            element.textContent = Math.round(current);
        }
    }, 16);
}

// Format currency
function formatCurrency(amount, currency = 'SEK') {
    return `${amount.toLocaleString()} ${currency}`;
}

// Validate email
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        padding: 1rem 1.5rem;
        background-color: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#FF6B6B' : '#2196F3'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(function() {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(function() {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Log when page is ready
console.log('%c🎉 KLYQ Website Loaded Successfully!', 'color: #D4AF37; font-size: 16px; font-weight: bold;');
console.log('%c📱 Modern NFC Solutions for a Digital World', 'color: #666; font-size: 12px;');
console.log('%c⚠️ This is a frontend mockup. Backend integration required for full functionality.', 'color: #FF6B6B; font-size: 12px;');
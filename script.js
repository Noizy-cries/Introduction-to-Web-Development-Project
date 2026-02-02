/**
 * Portfolio Website JavaScript
 * Muhammad Bilal - University of Faisalabad
 * Complete with all required functionality
 */

// ===== GLOBAL VARIABLES =====
const projectCards = document.querySelectorAll('.project-card');
const filterButtons = document.querySelectorAll('.filter-btn');
const skillBars = document.querySelectorAll('.skill-bar');
const contactForm = document.getElementById('contactForm');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.querySelector('.lightbox-close');

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio website initialized successfully!');
    
    // Initialize all modules
    initNavigation();
    initSmoothScrolling();
    initProjectFiltering();
    initSkillAnimations();
    initFormValidation();
    initLightbox();
    
    // Accessibility: Focus management for modal
    initAccessibility();
    
    // Console greeting
    console.log('Welcome to Muhammad Bilal\'s Portfolio Website!');
});

// ===== 1. NAVIGATION TOGGLE =====
function initNavigation() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!menuToggle || !navMenu) return;
    
    menuToggle.addEventListener('click', function() {
        // Toggle menu visibility
        navMenu.classList.toggle('active');
        
        // Update aria-expanded attribute for accessibility
        const isExpanded = navMenu.classList.contains('active');
        menuToggle.setAttribute('aria-expanded', isExpanded);
        
        // Toggle hamburger animation
        menuToggle.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = isExpanded ? 'hidden' : '';
        
        console.log('Navigation menu toggled:', isExpanded ? 'opened' : 'closed');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!menuToggle.contains(event.target) && !navMenu.contains(event.target)) {
            closeNavigation();
        }
    });
    
    // Close menu when pressing Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeNavigation();
        }
    });
    
    function closeNavigation() {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
}

// ===== 2. SMOOTH SCROLLING =====
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;
            
            // Close mobile menu if open
            const navMenu = document.querySelector('.nav-menu');
            const menuToggle = document.querySelector('.menu-toggle');
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
            
            // Calculate scroll position
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight - 20;
            
            // Smooth scroll
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Update URL without page reload
            history.pushState(null, null, targetId);
            
            console.log('Smooth scrolling to:', targetId);
        });
    });
}

// ===== 3. PROJECT FILTERING =====
function initProjectFiltering() {
    if (filterButtons.length === 0 || projectCards.length === 0) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Filter projects
            projectCards.forEach(card => {
                if (filterValue === 'all' || card.classList.contains(filterValue)) {
                    card.style.display = 'block';
                    
                    // Add animation
                    card.style.animation = 'none';
                    setTimeout(() => {
                        card.style.animation = 'fadeIn 0.5s ease';
                    }, 10);
                } else {
                    card.style.display = 'none';
                }
            });
            
            // Add CSS for fadeIn animation
            if (!document.querySelector('#fadeInAnimation')) {
                const style = document.createElement('style');
                style.id = 'fadeInAnimation';
                style.textContent = `
                    @keyframes fadeIn {
                        from { opacity: 0; transform: translateY(20px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                `;
                document.head.appendChild(style);
            }
            
            console.log('Filtered projects by:', filterValue);
        });
    });
}

// ===== 4. SKILL BAR ANIMATIONS =====
function initSkillAnimations() {
    if (skillBars.length === 0) return;
    
    // Create Intersection Observer for skill bars
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const level = skillBar.getAttribute('data-level');
                
                // Animate skill bar
                skillBar.style.width = '0%';
                setTimeout(() => {
                    skillBar.style.transition = 'width 1.5s ease';
                    skillBar.style.width = level + '%';
                }, 300);
                
                // Stop observing after animation
                observer.unobserve(skillBar);
                
                console.log('Animated skill bar to:', level + '%');
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe each skill bar
    skillBars.forEach(bar => {
        // Set initial state
        bar.style.width = '0%';
        observer.observe(bar);
    });
}

// ===== 5. FORM VALIDATION =====
function initFormValidation() {
    if (!contactForm) return;
    
    // Form elements
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const formMessage = document.getElementById('form-message');
    
    // Error elements
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    
    // Validation patterns
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const namePattern = /^[A-Za-z\s]{2,50}$/;
    
    // Real-time validation
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    messageInput.addEventListener('input', validateMessage);
    
    // Form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();
        
        if (isNameValid && isEmailValid && isMessageValid) {
            // Simulate form submission
            simulateFormSubmission();
        } else {
            showFormMessage('Please fix the errors in the form.', 'error');
        }
    });
    
    // Validation functions
    function validateName() {
        const value = nameInput.value.trim();
        
        if (!value) {
            showError(nameError, 'Name is required');
            return false;
        }
        
        if (!namePattern.test(value)) {
            showError(nameError, 'Name must be 2-50 characters (letters only)');
            return false;
        }
        
        clearError(nameError);
        return true;
    }
    
    function validateEmail() {
        const value = emailInput.value.trim();
        
        if (!value) {
            showError(emailError, 'Email is required');
            return false;
        }
        
        if (!emailPattern.test(value)) {
            showError(emailError, 'Please enter a valid email address');
            return false;
        }
        
        clearError(emailError);
        return true;
    }
    
    function validateMessage() {
        const value = messageInput.value.trim();
        
        if (!value) {
            showError(messageError, 'Message is required');
            return false;
        }
        
        if (value.length < 10) {
            showError(messageError, 'Message must be at least 10 characters');
            return false;
        }
        
        if (value.length > 1000) {
            showError(messageError, 'Message must be less than 1000 characters');
            return false;
        }
        
        clearError(messageError);
        return true;
    }
    
    // Helper functions
    function showError(errorElement, message) {
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
    }
    
    function clearError(errorElement) {
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
        }
    }
    
    function showFormMessage(message, type) {
        if (!formMessage) return;
        
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        // Focus on message for screen readers
        formMessage.setAttribute('tabindex', '-1');
        formMessage.focus();
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
        
        console.log('Form message:', type, '-', message);
    }
    
    function simulateFormSubmission() {
        // Show loading state
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitButton.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Reset button
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
            
            // Show success message
            showFormMessage('Thank you for your message! I will get back to you soon.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Clear all errors
            clearError(nameError);
            clearError(emailError);
            clearError(messageError);
            
            // Log success
            console.log('Form submitted successfully!');
        }, 1500);
    }
}

// ===== 6. LIGHTBOX FUNCTIONALITY =====
function initLightbox() {
    if (!lightbox || !lightboxImg || !lightboxClose) return;
    
    const projectImages = document.querySelectorAll('.project-img');
    
    // Add click event to all project images
    projectImages.forEach(image => {
        image.addEventListener('click', function() {
            openLightbox(this.src, this.alt);
        });
        
        // Also make images keyboard accessible
        image.setAttribute('tabindex', '0');
        image.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(this.src, this.alt);
            }
        });
    });
    
    // Close lightbox on button click
    lightboxClose.addEventListener('click', closeLightbox);
    
    // Close lightbox on overlay click
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Close lightbox on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
    
    function openLightbox(src, alt) {
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        lightboxCaption.textContent = alt;
        
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        
        // Focus trap inside lightbox
        const focusableElements = lightbox.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];
        
        if (firstFocusable) firstFocusable.focus();
        
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
        
        console.log('Lightbox opened for image:', alt);
    }
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        
        // Return focus to the image that was clicked
        const lastClickedImage = document.activeElement;
        if (lastClickedImage && lastClickedImage.classList.contains('project-img')) {
            lastClickedImage.focus();
        }
        
        console.log('Lightbox closed');
    }
}

// ===== 7. ACCESSIBILITY FEATURES =====
function initAccessibility() {
    // Add focus styles for keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('click', function() {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // Add CSS for focus styles
    const focusStyles = document.createElement('style');
    focusStyles.textContent = `
        .keyboard-navigation *:focus {
            outline: 3px solid #2563eb !important;
            outline-offset: 2px !important;
        }
        
        /* Skip link focus */
        .skip-link:focus {
            top: 0;
            left: 0;
            position: absolute;
            z-index: 1001;
        }
    `;
    document.head.appendChild(focusStyles);
    
    // Add role and aria attributes dynamically if missing
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (!img.hasAttribute('alt')) {
            img.setAttribute('alt', 'Portfolio image');
        }
    });
}

// ===== 8. ADDITIONAL FEATURES =====
// Back to top button (optional enhancement)
function initBackToTop() {
    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.setAttribute('aria-label', 'Back to top');
    backToTop.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        background: #2563eb;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        z-index: 999;
        font-size: 1.2rem;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(backToTop);
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.style.display = 'block';
        } else {
            backToTop.style.display = 'none';
        }
    });
}

// Initialize back to top button
setTimeout(initBackToTop, 1000);

// ===== ERROR HANDLING =====
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.message, 'at', e.filename, 'line', e.lineno);
    
    // Display user-friendly error message (optional)
    if (!document.querySelector('.error-banner')) {
        const errorBanner = document.createElement('div');
        errorBanner.className = 'error-banner';
        errorBanner.innerHTML = `
            <p>Oops! Something went wrong. Please refresh the page or try again later.</p>
            <button onclick="this.parentElement.remove()">Dismiss</button>
        `;
        errorBanner.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            background: #ef4444;
            color: white;
            padding: 10px;
            text-align: center;
            z-index: 9999;
        `;
        document.body.appendChild(errorBanner);
    }
});

// ===== PERFORMANCE OPTIMIZATION =====
// Debounce scroll events
let scrollTimeout;
window.addEventListener('scroll', function() {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        // Handle scroll-based animations here
    }, 100);
});

// Log page load performance
window.addEventListener('load', function() {
    const loadTime = window.performance.timing.domContentLoadedEventEnd - window.performance.timing.navigationStart;
    console.log(`Page loaded in ${loadTime}ms`);
});
// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initHeader();
    initHeroSlider();
    initMobileMenu();
    initServicesSlider();
    initTestimonialsSlider();
    initVideoPlayer();
    initBookingForm();
    initSmoothScroll();
});

// Header scroll effect
function initHeader() {
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Hero Slider
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            dots[i].classList.remove('active');
        });
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    // Auto slide
    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function stopSlideShow() {
        clearInterval(slideInterval);
    }

    // Dot click events
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            stopSlideShow();
            showSlide(index);
            startSlideShow();
        });
    });

    // Start slideshow
    startSlideShow();
}

// Mobile Menu
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Services Slider
function initServicesSlider() {
    const track = document.querySelector('.services-track');
    const prevBtn = document.querySelector('.service-prev');
    const nextBtn = document.querySelector('.service-next');
    const cards = document.querySelectorAll('.service-card');
    
    if (!track || cards.length === 0) return;

    let currentPosition = 0;
    const cardWidth = cards[0].offsetWidth + 30; // card width + gap
    const maxPosition = (cards.length - 3) * cardWidth;

    function updateSlider() {
        track.style.transform = `translateX(-${currentPosition}px)`;
    }

    prevBtn.addEventListener('click', function() {
        if (currentPosition > 0) {
            currentPosition -= cardWidth;
            if (currentPosition < 0) currentPosition = 0;
            updateSlider();
        }
    });

    nextBtn.addEventListener('click', function() {
        if (currentPosition < maxPosition) {
            currentPosition += cardWidth;
            if (currentPosition > maxPosition) currentPosition = maxPosition;
            updateSlider();
        }
    });

    // Responsive adjustment
    window.addEventListener('resize', function() {
        const newCardWidth = cards[0].offsetWidth + 30;
        currentPosition = Math.floor(currentPosition / cardWidth) * newCardWidth;
        if (currentPosition > (cards.length - 3) * newCardWidth) {
            currentPosition = (cards.length - 3) * newCardWidth;
        }
        updateSlider();
    });
}

// Testimonials Slider
function initTestimonialsSlider() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.t-dot');
    let currentTestimonial = 0;
    let testimonialInterval;

    function showTestimonial(index) {
        testimonials.forEach((testimonial, i) => {
            testimonial.classList.remove('active');
            dots[i].classList.remove('active');
        });
        
        testimonials[index].classList.add('active');
        dots[index].classList.add('active');
        currentTestimonial = index;
    }

    function nextTestimonial() {
        const next = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(next);
    }

    // Auto rotate
    function startTestimonialShow() {
        testimonialInterval = setInterval(nextTestimonial, 6000);
    }

    function stopTestimonialShow() {
        clearInterval(testimonialInterval);
    }

    // Dot click events
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            stopTestimonialShow();
            showTestimonial(index);
            startTestimonialShow();
        });
    });

    // Start auto rotation
    startTestimonialShow();
}

// Video Player
function initVideoPlayer() {
    const video = document.querySelector('.video-container video');
    const playOverlay = document.querySelector('.video-play-overlay');
    const playBtn = document.querySelector('.play-btn');

    if (!video || !playOverlay || !playBtn) return;

    playOverlay.addEventListener('click', function() {
        if (video.paused) {
            video.play();
            playOverlay.classList.add('hidden');
        }
    });

    video.addEventListener('pause', function() {
        playOverlay.classList.remove('hidden');
    });

    video.addEventListener('play', function() {
        playOverlay.classList.add('hidden');
    });

    video.addEventListener('ended', function() {
        playOverlay.classList.remove('hidden');
    });
}

// Booking Form
function initBookingForm() {
    const form = document.getElementById('bookingForm');
    
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            checkin: document.getElementById('checkin').value,
            checkout: document.getElementById('checkout').value
        };

        // Validate dates
        if (formData.checkin && formData.checkout) {
            const checkinDate = new Date(formData.checkin);
            const checkoutDate = new Date(formData.checkout);
            
            if (checkoutDate <= checkinDate) {
                alert('Check-out date must be after check-in date.');
                return;
            }
        }

        // Show success message
        alert('Thank you for your booking request! We will contact you shortly to confirm your reservation.');
        
        // Reset form
        form.reset();
    });

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput) checkinInput.setAttribute('min', today);
    if (checkoutInput) checkoutInput.setAttribute('min', today);

    // Update checkout min date when checkin changes
    if (checkinInput) {
        checkinInput.addEventListener('change', function() {
            if (checkoutInput) {
                checkoutInput.setAttribute('min', this.value);
            }
        });
    }
}

// Smooth Scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Intersection Observer for animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.room-card, .service-card, .amenity-card, .feature-card').forEach(el => {
    observer.observe(el);
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .room-card, .service-card, .amenity-card, .feature-card {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .animate-in {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero && scrolled < window.innerHeight) {
        const parallaxElements = document.querySelectorAll('.slide');
        parallaxElements.forEach(el => {
            if (el.classList.contains('active')) {
                el.style.backgroundPositionY = (scrolled * 0.5) + 'px';
            }
        });
    }
});

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

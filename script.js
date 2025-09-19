

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent default form behavior

    const formData = new FormData(form);

    fetch("https://formsubmit.co/ajax/solutionsnelson@gmail.com", {
      method: "POST",
      headers: {
        'Accept': 'application/json'
      },
      body: formData
    })
    .then(response => response.json())
    .then(data => {
      alert("Message sent successfully!");
      form.reset(); // Clear form fields
    })
    .catch(error => {
      console.error("Error:", error);
      alert("Oops! Something went wrong. Please try again.");
    });
  });
});



document.addEventListener('DOMContentLoaded', function() {
    // Theme Toggle
    const themeToggle = document.querySelector('.theme-toggle');
    const body = document.body;
    
    // Check for saved theme preference or use preferred color scheme
    const savedTheme = localStorage.getItem('theme') || 
                      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    });
    
    function setTheme(theme) {
        body.setAttribute('data-theme', theme);
    }
    
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navbar = document.querySelector('.navbar');
    
    menuToggle.addEventListener('click', () => {
        navbar.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });
    
    // Active link highlighting
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 300) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
        
        // Header shadow on scroll
        if (window.scrollY > 50) {
            document.querySelector('.header').classList.add('scrolled');
        } else {
            document.querySelector('.header').classList.remove('scrolled');
        }
        
        // Back to top button
        if (window.scrollY > 500) {
            document.querySelector('.back-to-top').classList.add('active');
        } else {
            document.querySelector('.back-to-top').classList.remove('active');
        }
    });
    
    // Project Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            projectItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // Animate skill bars on scroll
    const skillBars = document.querySelectorAll('.skill-progress');
    
    function animateSkillBars() {
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = '0';
            
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    bar.style.width = width + '%';
                    observer.unobserve(bar.parentElement);
                }
            });
            
            observer.observe(bar.parentElement);
        });
    }
    
    animateSkillBars();
    
    // Form Validation
    const form = document.getElementById('form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            
            // Validate name
            const name = document.getElementById('name');
            if (name.value.trim() === '') {
                showError(name, 'Name is required');
                isValid = false;
            } else {
                showSuccess(name);
            }
            
            // Validate email
            const email = document.getElementById('email');
            if (email.value.trim() === '') {
                showError(email, 'Email is required');
                isValid = false;
            } else if (!isValidEmail(email.value.trim())) {
                showError(email, 'Please enter a valid email');
                isValid = false;
            } else {
                showSuccess(email);
            }
            
            // Validate message
            const message = document.getElementById('message');
            if (message.value.trim() === '') {
                showError(message, 'Message is required');
                isValid = false;
            } else {
                showSuccess(message);
            }
            
            // Submit form if valid
            if (isValid) {
                submitForm(form);
            }
        });
    }
    
    function showError(input, message) {
        const formGroup = input.parentElement;
        formGroup.classList.add('error');
        const small = formGroup.querySelector('small');
        small.innerText = message;
    }
    
    function showSuccess(input) {
        const formGroup = input.parentElement;
        formGroup.classList.remove('error');
    }
    
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Testimonials Carousel
    const testimonials = document.querySelectorAll('.testimonial-item');
    let currentTestimonial = 0;
    let testimonialInterval;

    function showTestimonialsGroup(startIndex) {
        testimonials.forEach((item, i) => {
            item.classList.remove('active');
        });
        for (let i = 0; i < 3; i++) {
            const idx = (startIndex + i) % testimonials.length;
            testimonials[idx].classList.add('active');
        }
    }
    function startCarousel() {
        testimonialInterval = setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            showTestimonialsGroup(currentTestimonial);
        }, 5000);
    }
    function stopCarousel() {
        clearInterval(testimonialInterval);
    }
    if (testimonials.length) {
        showTestimonialsGroup(currentTestimonial);
        document.querySelector('.testimonials-carousel').addEventListener('mouseenter', stopCarousel);
        document.querySelector('.testimonials-carousel').addEventListener('mouseleave', startCarousel);
        startCarousel();
    }
    // Parallax effect for hero background
    const heroBg = document.querySelector('.hero-animated-bg');
    window.addEventListener('scroll', () => {
        if (heroBg) {
            const offset = window.scrollY * 0.2;
            heroBg.style.transform = `translateY(${offset}px)`;
        }
    });
});
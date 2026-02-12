document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');

    if (menuToggle && navList) {
        menuToggle.addEventListener('click', () => {
            navList.classList.toggle('active');
            const isExpanded = navList.classList.contains('active');
            menuToggle.setAttribute('aria-expanded', isExpanded);
        });
    }

    // Sticky Header Effect
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(10, 14, 23, 0.98)';
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
        } else {
            header.style.background = 'rgba(10, 14, 23, 0.9)';
            header.style.boxShadow = 'none';
        }
    });

    // Form Handling (Newsletter)
    const newsletterForm = document.getElementById('newsletter-form');
    const feedbackMsg = document.getElementById('form-feedback');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent actual submission
            
            // Get form data
            const formData = new FormData(newsletterForm);
            const data = Object.fromEntries(formData.entries());
            
            // Simulation log for tracking training
            console.log('Form Submitted (Track this event):', {
                event: 'form_submit',
                form_id: 'newsletter-form',
                data: {
                    ...data,
                    email: '[REDACTED]' // Privacy simulation
                }
            });

            // Simulate loading
            const submitBtn = newsletterForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = 'Envoi...';

            setTimeout(() => {
                // Success State
                feedbackMsg.textContent = 'Inscription réussie ! Merci de rejoindre la communauté.';
                feedbackMsg.className = 'form-message success';
                
                // Reset form
                newsletterForm.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;

                // Fire a custom event for easier GTM tracking if needed
                window.dispatchEvent(new CustomEvent('newsletter_signup_success'));
            }, 1500);
        });
    }

    // "Get Tickets" Button Tracking Simulation
    const ticketBtns = document.querySelectorAll('a[href="#tickets"], a[href="#register"]');
    ticketBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            console.log('CTA Clicked (Track this event):', {
                event: 'cta_click',
                cta_id: btn.id,
                cta_text: btn.textContent.trim(),
                destination: btn.getAttribute('href')
            });
        });
    });
});

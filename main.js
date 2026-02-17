/**
 * main.js
 * ──────────────────────────────────────────────
 * Vanilla JS controller for the portfolio site.
 *
 * Responsibilities:
 *   1. Single-page navigation (tab switching)
 *   2. Active nav-link highlighting
 *   3. Header shadow on scroll
 *   4. Scroll-reveal animations (IntersectionObserver)
 *   5. Mobile hamburger menu toggle
 *   6. Contact-form submission (client-side demo)
 * ──────────────────────────────────────────────
 */

(function () {
    'use strict';

    /* ──────────────────────────────────────────
       CACHED ELEMENTS
       ────────────────────────────────────────── */
    const header      = document.getElementById('mainHeader');
    const navLinks    = document.querySelectorAll('.nav-link');
    const pages       = document.querySelectorAll('.page');
    const hamburger   = document.querySelector('.hamburger');
    const mobileMenu  = document.querySelector('.nav-links');
    const contactForm = document.getElementById('contactForm');
    const formToast   = document.getElementById('formToast');

    /* ──────────────────────────────────────────
       1.  PAGE NAVIGATION
           Show the requested section; hide the rest.
       ────────────────────────────────────────── */
    function showPage(pageName) {
        // Hide all pages
        pages.forEach(function (page) {
            page.classList.remove('active');
        });

        // Show the target page
        const target = document.getElementById(pageName);
        if (target) {
            target.classList.add('active');
        }

        // Update nav active states (see section 2)
        updateNavActive(pageName);

        // Scroll to top smoothly
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Close mobile menu if open
        closeMobileMenu();

        // Trigger scroll-reveal for the new page (slight delay lets the page render first)
        setTimeout(triggerReveals, 60);
    }

    // Expose globally so onclick attributes in HTML can call it
    window.showPage = showPage;

    /* ──────────────────────────────────────────
       2.  ACTIVE NAV LINK
           Add/remove the .active class on nav links.
       ────────────────────────────────────────── */
    function updateNavActive(pageName) {
        navLinks.forEach(function (link) {
            if (link.dataset.page === pageName) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // Click handler on each nav link
    navLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            showPage(link.dataset.page);
        });
    });

    /* ──────────────────────────────────────────
       3.  HEADER SHADOW ON SCROLL
           Adds .scrolled to <header> once the user
           scrolls past 30 px.
       ────────────────────────────────────────── */
    window.addEventListener('scroll', function () {
        header.classList.toggle('scrolled', window.scrollY > 30);
    });

    /* ──────────────────────────────────────────
       4.  SCROLL-REVEAL ANIMATIONS
           Uses IntersectionObserver to add .visible
           to elements with class .reveal, .project-card,
           and .skill-chip as they enter the viewport.
           Project cards and skill chips also get a
           staggered delay based on their grid position.
       ────────────────────────────────────────── */

    // Generic reveal observer – fires once per element
    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);   // one-shot
            }
        });
    }, { threshold: 0.15 });

    // Staggered card observer – calculates delay from sibling index
    const cardObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting && !entry.target.classList.contains('visible')) {
                // Index within its parent grid for stagger
                const siblings = Array.from(entry.target.parentNode.children);
                const index    = siblings.indexOf(entry.target);
                const delay    = index * 70;   // 70 ms per card

                setTimeout(function () {
                    // Restore the inline hidden state we set in triggerReveals()
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.classList.add('visible');
                }, delay);

                cardObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    /**
     * triggerReveals()
     * Attach observers to every .reveal, .project-card, and .skill-chip
     * that is currently inside the active page and hasn't been revealed yet.
     */
    function triggerReveals() {
        const activePage = document.querySelector('.page.active');
        if (!activePage) return;

        // Basic reveal elements (section headers, about cards, etc.)
        activePage.querySelectorAll('.reveal').forEach(function (el) {
            if (!el.classList.contains('visible')) {
                revealObserver.observe(el);
            }
        });

        // Project cards (staggered)
        activePage.querySelectorAll('.project-card').forEach(function (card) {
            if (!card.classList.contains('visible')) {
                // Set up the initial hidden state via inline style
                card.style.opacity   = '0';
                card.style.transform = 'translateY(24px)';
                card.style.transition = 'opacity 0.55s cubic-bezier(0.4,0,0.2,1), transform 0.55s cubic-bezier(0.4,0,0.2,1), border-color 0.35s, box-shadow 0.35s';
                cardObserver.observe(card);
            }
        });

        // Skill chips (staggered)
        activePage.querySelectorAll('.skill-chip').forEach(function (chip) {
            if (!chip.classList.contains('visible')) {
                chip.style.opacity   = '0';
                chip.style.transform = 'translateY(14px)';
                chip.style.transition = 'opacity 0.5s cubic-bezier(0.4,0,0.2,1), transform 0.5s cubic-bezier(0.4,0,0.2,1), border-color 0.35s, box-shadow 0.35s';
                cardObserver.observe(chip);
            }
        });
    }

    /* ──────────────────────────────────────────
       5.  MOBILE HAMBURGER MENU
       ────────────────────────────────────────── */
    if (hamburger) {
        hamburger.addEventListener('click', function () {
            const isOpen = mobileMenu.classList.toggle('open');
            hamburger.classList.toggle('open', isOpen);
        });
    }

    function closeMobileMenu() {
        if (mobileMenu)  mobileMenu.classList.remove('open');
        if (hamburger)   hamburger.classList.remove('open');
    }

   /* ──────────────────────────────────────────
   6. CONTACT FORM (EmailJS + Professional Loading)
   ────────────────────────────────────────── */

if (contactForm) {

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Basic required validation
    const required = contactForm.querySelectorAll('[required]');
    let valid = true;

    required.forEach(function (field) {
      if (!field.value.trim()) {
        field.style.borderColor = '#e74c3c';
        valid = false;
      } else {
        field.style.borderColor = '';
      }
    });

    if (!valid) return;

    const params = {
      name: document.getElementById('contactName').value.trim(),
      email: document.getElementById('contactEmail').value.trim(),
      subject: document.getElementById('contactSubject').value.trim(),
      message: document.getElementById('contactMessage').value.trim()
    };

    const btn = contactForm.querySelector('button[type="submit"]');
    const originalBtnContent = btn.innerHTML;

    // Activate loading state
    btn.disabled = true;
    btn.classList.add('is-loading');
    btn.innerHTML = `
      <span class="btn-spinner"></span>
      Sending...
    `;

    emailjs.send('service_s21b3mi', 'template_v9phvoc', params)
      .then(function () {

        if (formToast) formToast.classList.add('show');

        setTimeout(function () {
          contactForm.reset();
          if (formToast) formToast.classList.remove('show');
        }, 3000);

      })
      .catch(function (error) {
        alert('Failed to send message. Please try again.');
        console.log('EmailJS error:', error);
      })
      .finally(function () {

        btn.disabled = false;
        btn.classList.remove('is-loading');
        btn.innerHTML = originalBtnContent;

      });
  });

  // Remove red border as user types
  contactForm.querySelectorAll('input, textarea').forEach(function (field) {
    field.addEventListener('input', function () {
      field.style.borderColor = '';
    });
  });

}


    /* ──────────────────────────────────────────
       INIT  —  run reveals for the default page on load
       ────────────────────────────────────────── */
    document.addEventListener('DOMContentLoaded', function () {
        triggerReveals();
    });

})(); // end IIFE

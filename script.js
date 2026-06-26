/**
 * Greatest Minds Encyclopedia - Navigation & Interactivity
 */
(function() {
    'use strict';

    const navContainer = document.getElementById('mainNav');
    const navButtons = document.querySelectorAll('.nav-btn');
    const jumpTopButton = document.getElementById('jumpTop');
    const sectionIds = Array.from(navButtons).map(btn => btn.getAttribute('data-target'));
    const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

    function getCurrentSectionId() {
        let currentId = sectionIds[0] || 'home';
        const viewportMiddle = window.innerHeight / 3;
        for (let i = sections.length - 1; i >= 0; i--) {
            const section = sections[i];
            if (!section) continue;
            const rect = section.getBoundingClientRect();
            if (rect.top <= viewportMiddle) {
                currentId = sectionIds[i];
                break;
            }
        }
        return currentId;
    }

    function updateActiveNav() {
        const currentId = getCurrentSectionId();
        navButtons.forEach(btn => {
            const target = btn.getAttribute('data-target');
            btn.classList.toggle('active', target === currentId);
        });
    }

    function scrollToSection(targetId) {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            const navHeight = navContainer ? navContainer.offsetHeight + 40 : 90;
            const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - navHeight;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
    }

    navButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-target');
            scrollToSection(targetId);
            navButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.setAttribute('tabindex', '-1');
                targetSection.focus({ preventScroll: true });
            }
        });
    });

    if (jumpTopButton) {
        jumpTopButton.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        window.addEventListener('scroll', function() {
            const shouldShow = window.pageYOffset > 600;
            jumpTopButton.style.opacity = shouldShow ? '1' : '0';
            jumpTopButton.style.pointerEvents = shouldShow ? 'auto' : 'none';
        });
    }

    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(function() {
                updateActiveNav();
                ticking = false;
            });
            ticking = true;
        }
    });

    navButtons.forEach(btn => {
        btn.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    function init() {
        updateActiveNav();
        if (jumpTopButton && window.pageYOffset <= 600) {
            jumpTopButton.style.opacity = '0';
            jumpTopButton.style.pointerEvents = 'none';
        }
        if (window.location.hash) {
            const hashId = window.location.hash.substring(1);
            const matchingSection = document.getElementById(hashId);
            if (matchingSection && sectionIds.includes(hashId)) {
                setTimeout(() => scrollToSection(hashId), 150);
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
/* PARCHE PARA WARNINGS DE TOUCH */
(function() {
    var supportsPassive = false;
    try {
        var opts = Object.defineProperty({}, 'passive', {
            get: function() { supportsPassive = true; }
        });
        window.addEventListener("testPassive", null, opts);
        window.removeEventListener("testPassive", null, opts);
    } catch (e) {}

    var originalAddEventListener = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function(type, listener, options) {
        var useSeparator = (type === 'touchstart' || type === 'touchmove' || type === 'wheel' || type === 'mousewheel');
        if (useSeparator && supportsPassive) {
            if (typeof options === 'boolean') {
                options = { capture: options, passive: true };
            } else if (typeof options === 'object' && options !== null) {
                options.passive = true;
            } else {
                options = { passive: true };
            }
        }
        return originalAddEventListener.call(this, type, listener, options);
    };
})();

/* MODAL LOGIN / REGISTRO */
function showAuthSection(type) {
    document.getElementById('tab-login').classList.remove('active');
    document.getElementById('tab-register').classList.remove('active');
    document.getElementById('section-login').classList.remove('active');
    document.getElementById('section-register').classList.remove('active');

    if (type === 'login') {
        document.getElementById('tab-login').classList.add('active');
        document.getElementById('section-login').classList.add('active');
    } else {
        document.getElementById('tab-register').classList.add('active');
        document.getElementById('section-register').classList.add('active');
    }
}

function openLogin() {
    const modal = document.getElementById('loginModal');
    if (modal) modal.style.display = 'flex';
}

function closeLogin() {
    const modal = document.getElementById('loginModal');
    if (modal) modal.style.display = 'none';
}

window.addEventListener('click', (event) => {
    const modal = document.getElementById('loginModal');
    if (event.target === modal) {
        closeLogin();
    }
});

/* SOLAPA FLOTANTE DE CONTACTO */
function toggleContactForm() {
    const contact = document.getElementById('fixed-contact');
    if (!contact) return;

    if (window.innerWidth < 768) {
        contact.classList.toggle('active');
    } else {
        window.location.href = '#section_inscription';
    }
}

/* INICIALIZACIÓN CUANDO CARGA EL DOM */
document.addEventListener('DOMContentLoaded', () => {
    // Menú hamburguesa móvil
    const burger = document.getElementById('mobile-burger');
    const menu = document.getElementById('mobile-menu');

    if (burger && menu) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            menu.classList.toggle('active');
            document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
        });

        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('active');
                burger.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Solapa flotante
    const floatingTab = document.getElementById('floating-tab');
    if (floatingTab) {
        floatingTab.onclick = (e) => {
            e.preventDefault();
            toggleContactForm();
        };
    }

    // Animación al hacer scroll
    const reveals = document.querySelectorAll('.reveal-on-scroll, .reveal-section');
    const checkScroll = () => {
        const windowHeight = window.innerHeight;
        reveals.forEach((el) => {
            if (el.getBoundingClientRect().top < windowHeight - 120) {
                el.classList.add('active');
            }
        });
    };

    if (reveals.length > 0) {
        window.addEventListener('scroll', checkScroll);
        checkScroll();
    }
});

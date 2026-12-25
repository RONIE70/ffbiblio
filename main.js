document.addEventListener('DOMContentLoaded', () => {
    // 1. Menú hamburguesa en móvil
    const menuBtn = document.getElementById('bpnaMenuBtn');
    const navLinks = document.getElementById('bpnaNavLinks');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // 2. Animación de entrada al hacer scroll
    const reveals = document.querySelectorAll('.reveal-on-scroll, .reveal-section');

    const checkScroll = () => {
        const windowHeight = window.innerHeight;
        reveals.forEach((el) => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - 120) {
                el.classList.add('active');
            }
        });
    };

    if (reveals.length > 0) {
        window.addEventListener('scroll', checkScroll);
        checkScroll(); // Por si ya hay elementos visibles al cargar
    }
});

    /* PARCHE DEFINITIVO PARA WARNINGS DE TOUCH [cite: 889-903] */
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
                } else if (typeof options === 'object') {
                    options.passive = true;
                } else if (options === undefined || options === null) {
                    options = { passive: true };
                }
            }
            return originalAddEventListener.call(this, type, listener, options);
        };
    })();


        function toggleContactForm() {
    var contact = document.getElementById('fixed-contact');
    
    // Si la vista es móvil (menos de 768px), alterna la clase para que emerja
    if (window.innerWidth < 768) {
        contact.classList.toggle('active');
    } else {
        // En desktop, mantenemos tu lógica de redirigir o también puedes usar el toggle
        window.location.href = '#section_inscription';
    }
}

// Asignar el evento al hacer clic en la solapa
document.getElementById('floating-tab').onclick = function(e) {
    e.preventDefault();
    toggleContactForm();
};
        
        // Asignar función a la pestaña (solo redirige, el hover CSS se encarga del despliegue en desktop)
        document.getElementById('floating-tab').onclick = function() {
            window.location.href = '#section_inscription';
        };

        function showAuthSection(type) {
    // Resetear clases activas en pestañas
    document.getElementById('tab-login').classList.remove('active');
    document.getElementById('tab-register').classList.remove('active');
    
    // Resetear visibilidad de secciones
    document.getElementById('section-login').classList.remove('active');
    document.getElementById('section-register').classList.remove('active');

    // Activar la seleccionada
    if (type === 'login') {
        document.getElementById('tab-login').classList.add('active');
        document.getElementById('section-login').classList.add('active');
    } else {
        document.getElementById('tab-register').classList.add('active');
        document.getElementById('section-register').classList.add('active');
    }
}

    // Función para mostrar el modal
    function openLogin() {
        const modal = document.getElementById('loginModal');
        modal.style.display = 'flex'; // Cambia de 'none' a 'flex' para que se vea
    }

    // Función para ocultar el modal
    function closeLogin() {
        const modal = document.getElementById('loginModal');
        modal.style.display = 'none'; // Lo vuelve a ocultar
    }

    // Cerrar automáticamente si el usuario hace clic en el fondo oscuro
    window.onclick = function(event) {
        const modal = document.getElementById('loginModal');
        if (event.target == modal) {
            closeLogin();
        }
    }

    
    document.addEventListener('DOMContentLoaded', () => {
        const burger = document.querySelector('.styled__Hamburguer-sc-1p531bp-3');
        const menu = document.querySelector('.styled__Menu-sc-xdixc-0');

        if (burger) {
            burger.onclick = () => {
                menu.classList.toggle('active');
            };
        }
    });


document.addEventListener('DOMContentLoaded', () => {
  const burger = document.getElementById('mobile-burger');
  const menu   = document.getElementById('mobile-menu');

  if (!burger || !menu) return;

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    menu.classList.toggle('active');

    // Bloquea scroll del body
    document.body.style.overflow =
      menu.classList.contains('active') ? 'hidden' : '';
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('active');
      burger.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
});


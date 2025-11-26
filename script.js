document.addEventListener('DOMContentLoaded', () => {
 // Formulario de contacto
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('¡Gracias por tu mensaje! Te responderemos pronto.');
        e.target.reset();
      });
    }
    
    // Formulario de registro
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
      signupForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const input = e.target.querySelector('input');
        const msg = document.getElementById('signup-message');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (input && emailRegex.test(input.value)) {
          if (msg) {
            msg.textContent = '¡Gracias por suscribirte!';
            msg.style.color = '#FFC846';
            msg.classList.add('show');
          }
          input.value = '';

          setTimeout(() => {
            if (msg) msg.classList.remove('show');
          }, 5000);
        }
      });
    }

    // Smooth scroll
    const scrollOffsets = {
      'artists': 10,
      'schedule': -10,
      'tickets': 5,
      'shop': -5,
      'about': -30,
      'contact': 5
    };

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href && href.length > 1) { 
          e.preventDefault();
          const targetId = href.substring(1);
          const target = document.getElementById(targetId);
          
          if (target) {
            const offset = scrollOffsets[targetId] || 80;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
            
            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth'
            });
          }
        }
      });
    });

    
    const artistsSection = document.getElementById('artists');
    if (artistsSection) {
      const artistsCarousel = document.getElementById('artistsCarousel');
      const artistsLeft = artistsSection.querySelector('.arrow.left');
      const artistsRight = artistsSection.querySelector('.arrow.right');

      if (artistsCarousel && artistsLeft && artistsRight) {

        // Clonar items para loop infinito
        if (!artistsCarousel.dataset.cloned) {
          const items = Array.from(artistsCarousel.children);
          items.forEach(item => {
            const clone = item.cloneNode(true);
            artistsCarousel.appendChild(clone);
          });
          artistsCarousel.dataset.cloned = 'true';
        }

        // Variables de control
        let autoScrollInterval = null;
        const normalSpeed = 1.5;
        const fastSpeed = 6;

        // Función para iniciar autoplay
        function startAutoScroll(speed) {
          stopAutoScroll();
          
          autoScrollInterval = setInterval(() => {
            artistsCarousel.scrollLeft += speed;
            
            // Loop infinito
            const maxScroll = artistsCarousel.scrollWidth / 2;
            if (artistsCarousel.scrollLeft >= maxScroll) {
              artistsCarousel.scrollLeft = 0;
            }
          }, 20);
        }

        // Función para detener autoplay
        function stopAutoScroll() {
          if (autoScrollInterval) {
            clearInterval(autoScrollInterval);
            autoScrollInterval = null;
          }
        }

        // Acelerar al pasar mouse
        artistsCarousel.addEventListener('mouseenter', () => {
          startAutoScroll(fastSpeed);
        });


        // Volver a velocidad normal
        artistsCarousel.addEventListener('mouseleave', () => {
          startAutoScroll(normalSpeed);
        });

        artistsLeft.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const cardWidth = artistsCarousel.querySelector('.carousel-card')?.offsetWidth || 280;
          artistsCarousel.scrollBy({ 
            left: -(cardWidth + 20), 
            behavior: 'smooth' 
          });

        });

        artistsRight.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const cardWidth = artistsCarousel.querySelector('.carousel-card')?.offsetWidth || 280;
          artistsCarousel.scrollBy({ 
            left: cardWidth + 20, 
            behavior: 'smooth' 
          });
        });

        // Pausar autoplay al hacer click en las flechas
        artistsLeft.addEventListener('click', () => {
          stopAutoScroll();
          setTimeout(() => startAutoScroll(normalSpeed), 3000);
        });

        artistsRight.addEventListener('click', () => {
          stopAutoScroll();
          setTimeout(() => startAutoScroll(normalSpeed), 3000);
        });

        // Pausar cuando cambia visibilidad
        document.addEventListener('visibilitychange', () => {
          if (document.hidden) {
            stopAutoScroll();
          } else {
            startAutoScroll(normalSpeed);
          }
        });

        // Iniciar autoplay
        startAutoScroll(normalSpeed);
      } else {
        console.error('No se encontraron todos los elementos del carrusel de artistas');
      }
    }

    
    const shopSection = document.getElementById('shop');
    if (shopSection) {
      const shopCarousel = document.getElementById('shopCarousel');
      const shopLeft = shopSection.querySelector('.arrow.left');
      const shopRight = shopSection.querySelector('.arrow.right');

      if (shopCarousel && shopLeft && shopRight) {

        // Flechas para navegación manual
        shopLeft.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const cardWidth = shopCarousel.querySelector('.carousel-card')?.offsetWidth || 280;
          shopCarousel.scrollBy({ 
            left: -(cardWidth + 20), 
            behavior: 'smooth' 
          });
        });

        shopRight.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const cardWidth = shopCarousel.querySelector('.carousel-card')?.offsetWidth || 280;
          shopCarousel.scrollBy({ 
            left: cardWidth + 20, 
            behavior: 'smooth' 
          });
        });
      } else {
        console.error('No se encontraron todos los elementos del carrusel de tienda');
      }
    }

  });
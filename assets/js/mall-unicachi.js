(function () {
  'use strict';

  const WHATSAPP_NUMBER = '51921929962';
  // ✅ Ya NO hay URL de Google Sheets aquí. Ahora vive protegida en Netlify.

  // Año del footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Generar enlace de WhatsApp
  const waLink = (msg) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

  // Botón flotante
  const waFloat = document.getElementById('waFloat');
  if (waFloat) {
    waFloat.href = waLink(
      'Hola, vi su página y quiero información sobre los puestos en Mall Unicachi Lurín.'
    );
  }

  // Rubros
  // Rubros: [Nombre, Metraje, Descripción, Imagen, Estado ('agotado', 'pocos' o '')]
  const rubros = [
    ['Confitería', '42 m²', 'Espacios para dulces, abarrotes y productos de alta rotación.', 'assets/images/confiteria.jpeg', ''],
    ['Plásticos', '24 m²', 'Locales para plásticos, descartables y artículos del hogar.', 'assets/images/plasticos.jpeg', ''],
    ['Limpieza', '24 m²', 'Espacios para productos de limpieza y cuidado.', 'assets/images/limpieza.png', ''],
    ['Abarrotes', '12/18/24/32/42 m²', 'Locales para venta mayorista y abastecimiento.', 'assets/images/abarrotes.jpeg', 'pocos'],
    ['Pollos y avícolas', '12 m²', 'Puestos para venta especializada de productos avícolas.', 'assets/images/pollos.jpeg', ''],
    ['Pescados y mariscos', '12 m²', 'Espacios para productos marinos y comercio fresco.', 'assets/images/pescado.png', ''],
    ['Carnes y cerdos', '12 m²', 'Locales para carnes, embutidos y productos relacionados.', 'assets/images/carnes.jpeg', 'agotado'],
    ['Frutas', '16 m²', 'Puestos para frutas y productos frescos.', 'assets/images/frutas.jpeg', ''],
    ['Verduras y tubérculos', '16 m²', 'Espacios para verduras, tubérculos y granos verdes.', 'assets/images/verduras.jpeg', ''],
    ['Especerías', '12/24 m²', 'Puestos para condimentos, granos y productos secos.', 'assets/images/especerias.jpeg', ''],
    ['Comidas', '9/12 m²', 'Locales para comida, aperitivos, jugos y atención rápida.', 'assets/images/COMIDA.jpeg', 'agotado'],
    ['Locales libres', '24 /18/ 12 m²', 'Opciones flexibles para nuevos giros comerciales.', 'assets/images/libre.jpeg', '']
  ];

  const grid = document.getElementById('rubrosGrid');

  if (grid) {
    grid.innerHTML = rubros.map(([rubro, metros, desc, img, estado]) => {
      // Define qué etiqueta mostrar según el estado
      let etiquetaHTML = '';
      if (estado === 'agotado') {
        etiquetaHTML = '<span class="estado-badge badge-agotado">Agotado</span>';
      } else if (estado === 'pocos') {
        etiquetaHTML = '<span class="estado-badge badge-pocos">¡Pocos locales!</span>';
      }

      return `
      <div class="col-lg-4 col-md-6">
        <div class="item ${estado === 'agotado' ? 'rubro-agotado' : ''}">
          ${etiquetaHTML}
          <a href="${waLink(`Hola, quiero información sobre el rubro ${rubro} en Mall Unicachi Lurín.`)}" target="_blank">
            <img src="${img}" alt="${rubro}">
          </a>

          <span class="category">${rubro.toUpperCase()}</span>

          <h6>${metros}</h6>

          <h4>
            <a href="${waLink(`Hola, quiero consultar disponibilidad para ${rubro} en Mall Unicachi Lurín.`)}" target="_blank">
              ${estado === 'agotado' ? 'Rubro agotado' : 'Consultar puesto disponible'}
            </a>
          </h4>

          <ul>
            <li>Rubro: <span>${rubro}</span></li>
            <li>Metraje: <span>${metros}</span></li>
            <li>Separación: <span>$500</span></li>
            <li>Estado: <span>${estado === 'agotado' ? 'Agotado' : 'Preventa'}</span></li>
            <li>Ubicación: <span>Lurín</span></li>
          </ul>

          <div class="main-button">
            <a href="${waLink(`Hola, quiero separar o consultar un puesto de ${rubro} en Mall Unicachi Lurín.`)}" target="_blank">
              ${estado === 'agotado' ? 'Consultar lista de espera' : 'Consultar por WhatsApp'}
            </a>
          </div>
        </div>
      </div>
    `;
    }).join('');
  }


  const leadForm = document.getElementById('leadForm');

  if (leadForm) {
    leadForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      const nombre = document.getElementById('nombre').value.trim();
      const celular = document.getElementById('celular').value.trim();
      const lugar = document.getElementById('lugar').value.trim();
      const rubro = document.getElementById('rubro').value;
      const mensaje = document.getElementById('mensaje').value.trim();
      const btn = this.querySelector('button[type="submit"]');
      const status = document.getElementById('formStatus');
      const old = btn.textContent;

      const showStatus = (type, text) => {
        if (!status) return;
        status.className = `form-status is-${type}`;
        status.textContent = text;
      };

      if (!/^\d{9}$/.test(celular)) {
        showStatus('error', 'El número de celular debe contener exactamente 9 dígitos.');
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Guardando datos...';
      if (status) { status.className = 'form-status'; status.textContent = ''; }

      const payload = {
        fecha: new Date().toLocaleString('es-PE'),
        nombre, celular, lugar, rubro, mensaje
      };

      let texto = `Hola, soy ${nombre} (Cel: ${celular}). Te escribo desde ${lugar}. Estoy interesado en el rubro "${rubro}" en Mall Unicachi Lurín.`;
      if (mensaje) texto += ` Mensaje: ${mensaje}`;

      try {
        const response = await fetch('/.netlify/functions/enviar-lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result.ok) throw new Error(result.error || 'No se pudo guardar el registro');

        showStatus('success', 'Tus datos fueron registrados correctamente. Ahora abriremos WhatsApp.');
        window.open(waLink(texto), '_blank', 'noopener');
        leadForm.reset();
      } catch (error) {
        console.error(error);
        showStatus('error', 'No se pudo guardar en Google Sheets. Verifica la variable SHEETS_WEBAPP_URL en Netlify. Puedes continuar por WhatsApp.');
        window.open(waLink(texto), '_blank', 'noopener');
      } finally {
        btn.disabled = false;
        btn.textContent = old;
      }
    });
  }

  // Galería
  const galeriaCarousel = document.getElementById('galeriaUnicachiCarousel');

  if (galeriaCarousel) {

    const thumbs = [...document.querySelectorAll('.gallery-thumb')];

    thumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        thumbs.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
      });
    });

    galeriaCarousel.addEventListener('slid.bs.carousel', function (e) {
      thumbs.forEach(t => t.classList.remove('active'));
      if (thumbs[e.to]) thumbs[e.to].classList.add('active');
    });

  }

})();

/* Ajustes nav móvil: cerrar automáticamente al elegir una opción */
document.addEventListener('DOMContentLoaded', function () {
  const navLinks = document.querySelectorAll('.header-area .main-nav .nav a');
  const menuTrigger = document.querySelector('.header-area .main-nav .menu-trigger');
  const nav = document.querySelector('.header-area .main-nav .nav');

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 991 && nav) {
        if (window.jQuery) {
          window.jQuery(nav).slideUp(180);
        } else {
          nav.style.display = 'none';
        }
        if (menuTrigger) menuTrigger.classList.remove('active');
      }
    });
  });
});

const testimoniosSwiper = new Swiper('.testimonios-swiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: true,
        pauseOnMouseEnter: true 
    },
    pagination: {
        el: '.testimonios-pagination',
        clickable: true
    },
    navigation: {
        prevEl: '.testimonios-nav-prev',
        nextEl: '.testimonios-nav-next'
    },
    breakpoints: {
        768: { slidesPerView: 2, spaceBetween: 20 },
        992: { slidesPerView: 3, spaceBetween: 24 }
    }
});

document.querySelectorAll('.testimonio-play-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
        const media = this.closest('.testimonio-media');
        const videoSrc = media.getAttribute('data-video');
        media.innerHTML = `<video controls autoplay playsinline>
            <source src="${videoSrc}" type="video/mp4">
        </video>`;
        testimoniosSwiper.autoplay.stop();
    });
});

/* ===== TESTIMONIOS ===== */
/* ===== TESTIMONIOS ===== */

document.querySelectorAll('.testimonio-play-btn').forEach(function(btn){

    btn.addEventListener('click', function(){

        const media = this.closest('.testimonio-media');
        const videoSrc = media.getAttribute('data-video');


        // Pausar cualquier otro video activo
        document.querySelectorAll('.testimonio-media video').forEach(function(video){

            if(video.closest('.testimonio-media') !== media){

                video.pause();
                video.currentTime = 0;

            }

        });


        // Si ya tiene video, no crear otro
        if(media.querySelector('video')){
            return;
        }


        // Crear video
        media.innerHTML = `
            <video controls playsinline autoplay>
                <source src="${videoSrc}" type="video/mp4">
            </video>
        `;


        const video = media.querySelector('video');


        // Reproducir
        video.play();


        // Detener autoplay del swiper
        if(typeof testimoniosSwiper !== "undefined"){
            testimoniosSwiper.autoplay.stop();
        }


        // Cuando termina NO cambia slide
        video.addEventListener('ended', function(){

            if(typeof testimoniosSwiper !== "undefined"){
                testimoniosSwiper.autoplay.start();
            }

        });


    });

});

document.addEventListener('DOMContentLoaded', function () {
  const botonesGaleria = document.querySelectorAll('.gallery-thumb');
  const reproductor = document.getElementById('galeriaUnicachiCarousel');

  botonesGaleria.forEach(boton => {
    boton.addEventListener('click', function () {
      botonesGaleria.forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      if (window.innerWidth <= 991 && reproductor) {
        reproductor.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const carruselAvances = document.getElementById('avancesVideoCarousel');
  if (!carruselAvances) return;

  // Evita que Bootstrap cambie de video al tocar o deslizar sobre el reproductor
  carruselAvances.querySelectorAll('video').forEach(video => {
    video.addEventListener('touchstart', function (e) {
      e.stopPropagation();
    }, { passive: true });

    video.addEventListener('pointerdown', function (e) {
      e.stopPropagation();
    });
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const videosAvances = document.querySelectorAll('#avancesVideoCarousel video');

  videosAvances.forEach(video => {
    // Evita que otros scripts roben el toque en celular
    ['touchstart', 'touchend'].forEach(evento => {
      video.addEventListener(evento, function (e) {
        e.stopPropagation();
      }, { passive: true });
    });

    // Si el navegador móvil no arranca solo al tocar el área del video, lo forzamos
    video.addEventListener('touchend', function (e) {
      // Ignora si tocó exactamente en la barra inferior de controles (últimos 45px)
      const rect = video.getBoundingClientRect();
      const toqueEnControles = (e.changedTouches[0].clientY - rect.top) > (rect.height - 45);
      
      if (!toqueEnControles) {
        if (video.paused) {
          video.play();
        } else {
          video.pause();
        }
      }
    });
  });
});

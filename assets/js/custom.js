(function ($) {
	
	"use strict";

	// Page loading animation
	$(window).on('load', function() {

        $('#js-preloader').addClass('loaded');

    });


	$(window).scroll(function() {
	  var scroll = $(window).scrollTop();
	  var box = $('.header-text').height();
	  var header = $('header').height();

	  if (scroll >= box - header) {
	    $("header").addClass("background-header");
	  } else {
	    $("header").removeClass("background-header");
	  }
	})

	$('.owl-banner').owlCarousel({
	  center: true,
      items:1,
      loop:true,
      nav: true,
	  dots:true,
	  navText: ['<i class="fa fa-angle-left" aria-hidden="true"></i>','<i class="fa fa-angle-right" aria-hidden="true"></i>'],
      margin:30,
      responsive:{
        992:{
            items:1
        },
		1200:{
			items:1
		}
      }
	});

	var width = $(window).width();
		$(window).resize(function() {
		if (width > 767 && $(window).width() < 767) {
			location.reload();
		}
		else if (width < 767 && $(window).width() > 767) {
			location.reload();
		}
	})

	const elem = document.querySelector('.properties-box');
	const filtersElem = document.querySelector('.properties-filter');
	if (elem) {
		const rdn_events_list = new Isotope(elem, {
			itemSelector: '.properties-items',
			layoutMode: 'masonry'
		});
		if (filtersElem) {
			filtersElem.addEventListener('click', function(event) {
				if (!matchesSelector(event.target, 'a')) {
					return;
				}
				const filterValue = event.target.getAttribute('data-filter');
				rdn_events_list.arrange({
					filter: filterValue
				});
				filtersElem.querySelector('.is_active').classList.remove('is_active');
				event.target.classList.add('is_active');
				event.preventDefault();
			});
		}
	}


	// Menu Dropdown Toggle
	if($('.menu-trigger').length){
		$(".menu-trigger").on('click', function() {	
			$(this).toggleClass('active');
			$('.header-area .nav').slideToggle(200);
		});
	}


	// Menu elevator animation
	$('.scroll-to-section a[href*=\\#]:not([href=\\#])').on('click', function() {
		if (location.pathname.replace(/^\//,'') == this.pathname.replace(/^\//,'') && location.hostname == this.hostname) {
			var target = $(this.hash);
			target = target.length ? target : $('[name=' + this.hash.slice(1) +']');
			if (target.length) {
				var width = $(window).width();
				if(width < 991) {
					$('.menu-trigger').removeClass('active');
					$('.header-area .nav').slideUp(200);	
				}				
				$('html,body').animate({
					scrollTop: (target.offset().top) - 80
				}, 700);
				return false;
			}
		}
	});


	// Page loading animation
	$(window).on('load', function() {
		if($('.cover').length){
			$('.cover').parallax({
				imageSrc: $('.cover').data('image'),
				zIndex: '1'
			});
		}

		$("#preloader").animate({
			'opacity': '0'
		}, 600, function(){
			setTimeout(function(){
				$("#preloader").css("visibility", "hidden").fadeOut();
			}, 300);
		});
	});
    


})(window.jQuery);
/* ===========================================================
   TITULO DE PROPIEDAD
   Videos completos + imágenes 5 segundos
=========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const carouselElement = document.getElementById("tituloVideoCarousel");

    if (!carouselElement) return;

    const carousel = new bootstrap.Carousel(carouselElement, {
        interval: false,
        ride: false,
        wrap: true,
        touch: true
    });

    let timer = null;

    function stopVideos() {

        carouselElement.querySelectorAll("video").forEach(video => {
            video.pause();
            video.currentTime = 0;
        });

    }

    function playCurrentSlide() {

        clearTimeout(timer);

        stopVideos();

        const activeSlide = carouselElement.querySelector(".carousel-item.active");

        if (!activeSlide) return;

        const video = activeSlide.querySelector("video");

        if (video) {

            video.play().catch(() => {});

            video.onended = function () {
                carousel.next();
            };

        } else {

            timer = setTimeout(function () {
                carousel.next();
            }, 5000);

        }

    }

    carouselElement.addEventListener("slid.bs.carousel", playCurrentSlide);

    carouselElement.addEventListener("slide.bs.carousel", stopVideos);

    playCurrentSlide();

});
document.addEventListener("DOMContentLoaded", function () {

  function configurarCarrusel(id) {
    const carouselElement = document.getElementById(id);
    if (!carouselElement) return;

    const carousel = new bootstrap.Carousel(carouselElement, {
      interval: false,
      ride: false,
      wrap: true,
      touch: true
    });

    let timer;

    function stopVideos() {
      carouselElement.querySelectorAll("video").forEach(video => {
        video.pause();
        video.currentTime = 0;
      });
    }

    function playSlide() {
      clearTimeout(timer);
      stopVideos();

      const active = carouselElement.querySelector(".carousel-item.active");
      if (!active) return;

      const video = active.querySelector("video");

      if (video) {
        video.play().catch(() => {});
        video.onended = function () {
          carousel.next();
        };
      } else {
        timer = setTimeout(function () {
          carousel.next();
        }, 5000);
      }
    }

    carouselElement.addEventListener("slide.bs.carousel", stopVideos);
    carouselElement.addEventListener("slid.bs.carousel", playSlide);

    playSlide();
  }

  configurarCarrusel("tituloVideoCarousel");
  configurarCarrusel("galeriaUnicachiCarousel");

  // Pausar todos los videos al subir, bajar o salir de la página
  const allVideos = document.querySelectorAll("video");

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        entry.target.pause();
      }
    });
  }, {
    threshold: 0.25
  });

  allVideos.forEach(video => observer.observe(video));

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      allVideos.forEach(video => video.pause());
    }
  });

  window.addEventListener("pagehide", function () {
    allVideos.forEach(video => video.pause());
  });

  window.addEventListener("blur", function () {
    allVideos.forEach(video => video.pause());
  });

});

$(window).on('scroll', function() {

    var scrollPos = $(document).scrollTop();

    $('.nav li a').each(function () {

        var currLink = $(this);
        var refElement = $(currLink.attr("href"));

        if (refElement.length) {

            if (
                refElement.position().top <= scrollPos + 120 &&
                refElement.position().top + refElement.height() > scrollPos + 120
            ) {
                $('.nav li a').removeClass("active");
                currLink.addClass("active");
            }
        }

    });

});
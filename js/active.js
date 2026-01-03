(function ($) {
    'use strict';

    if ($.fn.owlCarousel) {
        // Hero Slider Active Code
        $(".caviar-hero-slides").owlCarousel({
            items: 1,
            loop: true,
            autoplay: true,
            smartSpeed: 1500,
            margin: 0,
            nav: true,
            navText: ['', '<i class="fa fa-arrow-right" aria-hidden="true"></i>']
        })
        var wel_slides = $('.caviar-hero-slides');
        wel_slides.owlCarousel();
        wel_slides.on('translate.owl.carousel', function (event) {
            $('.hero-content h2').removeClass('animated').hide();
            $('.hero-content p').removeClass('animated').hide();
            $('.hero-content .btn').removeClass('animated').hide();
            $('.hero-slides-nav, .caviar-hero-area .owl-next').removeClass('animated').hide();
        })
        wel_slides.on('translated.owl.carousel', function (event) {
            $('.hero-content h2').addClass('animated fadeIn').show();
            $('.hero-content p').addClass('animated fadeIn').show();
            $('.hero-content .btn').addClass('animated fadeIn').show();
            $('.hero-slides-nav, .caviar-hero-area .owl-next').addClass('animated fadeInUp').show();
        })
        // Testimonials Slider Active Code
        $(".caviar-testimonials-slides").owlCarousel({
            items: 3,
            loop: true,
            autoplay: true,
            smartSpeed: 1500,
            margin: 0,
            center: true,
            responsive: {
                0: {
                    items: 1
                },
                576: {
                    items: 2
                },
                992: {
                    items: 2
                }
            }
        })
        // Menu Slider Active Code
        $(".caviar-menu-slides").owlCarousel({
            items: 1,
            loop: true,
            autoplay: true,
            smartSpeed: 1500,
            autoplayTimeout: 12000,
            margin: 0,
            nav: true,
            navText: ['<i class="fa fa-arrow-left" aria-hidden="true"></i>', '<i class="fa fa-arrow-right" aria-hidden="true"></i>']
        })
    }

    // Search Active Code
    $('#search-btn, #closeBtn').on('click', function () {
        $('body').toggleClass('search-form-on');
    });

    // Dishes Menu Btn Style Active Code
    $('.portfolio-menu button').on('click', function () {
        $('.portfolio-menu button').removeClass('active');
        $(this).addClass('active');
    })
    
    // Dishes Menu Active Code
    if ($.fn.imagesLoaded) {
        $('.caviar-portfolio').imagesLoaded(function () {
            // filter items on button click
            $('.portfolio-menu').on('click', 'button', function () {
                var filterValue = $(this).attr('data-filter');
                $grid.isotope({
                    filter: filterValue
                });
            });
            // init Isotope
            var $grid = $('.caviar-portfolio').isotope({
                itemSelector: '.single_menu_item',
                percentPosition: true,
                masonry: {
                    columnWidth: '.single_menu_item'
                }
            });
        });
    }
    
    // Btn ScrollDown Active Code
    $("#menubtn").on('click', function () {
        $('html, body').animate({
            scrollTop: $("#menu").offset().top - 100
        }, 1500);
    });

    // :: 4.0 ScrollUp Active JS
    if ($.fn.scrollUp) {
        $.scrollUp({
            scrollSpeed: 1500,
            scrollText: '<i class="pe-7s-angle-up" aria-hidden="true"></i>'
        });
    }

    // onePageNav Active Code
    if ($.fn.onePageNav) {
        $('#caviarMenu').onePageNav({
            currentClass: 'active',
            scrollSpeed: 2000,
            easing: 'easeOutQuad'
        });
    }

    // PreventDefault a Click
    $("a[href='#']").on('click', function ($) {
        $.preventDefault();
    });

    // wow Active Code
    // Replaced WOW with GSAP ScrollTrigger-based reveals for smoother performance
    
    var $window = $(window);

    // Sticky Active JS
    $window.on('scroll', function () {
        if ($window.scrollTop() > 0) {
            $('body').addClass('sticky');
        } else {
            $('body').removeClass('sticky');
        }
    });

    // Preloader with GSAP for smoother fade-out
    $window.on('load', function () {
        if (window.gsap) {
            gsap.to('#preloader', {
                duration: 0.6,
                opacity: 0,
                ease: 'power2.out',
                onComplete: function () {
                    $('#preloader').remove();
                }
            });
        } else {
            $('#preloader').fadeOut('slow', function () {
                $(this).remove();
            });
        }
    });

})(jQuery);

// GSAP enhancements
(function () {
    if (!window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);

    function animateHero() {
        var tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.9 } });
        tl.from('.hero-content h2', { y: 40, opacity: 0 }, 0)
          .from('.hero-content p', { y: 40, opacity: 0 }, 0.1)
          .from('.hero-content .btn', { y: 30, opacity: 0 }, 0.2)
          .from('.hero-slides-nav, .caviar-hero-area .owl-next', { opacity: 0, y: 20 }, 0.3);
    }

    animateHero();
    var $welSlides = $('.caviar-hero-slides');
    if ($welSlides && $welSlides.length) {
        $welSlides.on('translate.owl.carousel', function () {
            gsap.set('.hero-content h2, .hero-content p, .hero-content .btn, .hero-slides-nav, .caviar-hero-area .owl-next', { opacity: 0 });
        });
        $welSlides.on('translated.owl.carousel', function () {
            animateHero();
        });
    }

    gsap.utils.toArray('.wow').forEach(function (el) {
        gsap.from(el, {
            opacity: 0,
            y: 50,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        });
    });

    gsap.utils.toArray('.breadcumb-area.bg-img, .reservation-side-thumb').forEach(function (el) {
        gsap.to(el, {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
    });

    gsap.from('.welcome-social-info a', {
        opacity: 0,
        x: -20,
        duration: 0.6,
        stagger: 0.08,
        scrollTrigger: {
            trigger: '.caviar-hero-area',
            start: 'top top'
        }
    });

    gsap.utils.toArray('.section-heading h2').forEach(function (el) {
        gsap.from(el, {
            opacity: 0,
            y: 60,
            filter: 'blur(8px)',
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            }
        });
    });

    gsap.utils.toArray('.caviar-single-dish, .single_menu_item').forEach(function (el) {
        gsap.from(el, {
            opacity: 0,
            y: 40,
            scale: 0.98,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                toggleActions: 'play none none reverse'
            }
        });
    });

    gsap.utils.toArray('.caviar-awards img').forEach(function (el, i) {
        gsap.from(el, {
            opacity: 0,
            y: 20,
            scale: 0.95,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.caviar-awards',
                start: 'top 80%'
            },
            delay: i * 0.06
        });
    });

    gsap.utils.toArray('.single-testimonial').forEach(function (el) {
        gsap.from(el, {
            opacity: 0,
            y: 30,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                toggleActions: 'play none none reverse'
            }
        });
    });

    gsap.from('.reservation-form .form-control', {
        opacity: 0,
        y: 25,
        duration: 0.6,
        ease: 'power2.out',
        stagger: 0.08,
        scrollTrigger: {
            trigger: '.reservation-form',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        }
    });

    gsap.from('.contact-form .form-control, .contact-form .contact-form-title p', {
        opacity: 0,
        y: 25,
        duration: 0.6,
        ease: 'power2.out',
        stagger: 0.08,
        scrollTrigger: {
            trigger: '.contact-form',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        }
    });

    gsap.to('.header_area', {
        backgroundColor: 'rgba(0,0,0,0.92)',
        boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
        scrollTrigger: {
            start: 'top top',
            end: '+=200',
            scrub: true
        }
    });

    if (window.innerWidth > 992) {
        var xTo = gsap.quickTo('.hero-slides-nav', 'x', { duration: 0.6, ease: 'power3.out' });
        var yTo = gsap.quickTo('.hero-slides-nav', 'y', { duration: 0.6, ease: 'power3.out' });
        window.addEventListener('mousemove', function (e) {
            var x = (e.clientX / window.innerWidth - 0.5) * 30;
            var y = (e.clientY / window.innerHeight - 0.5) * 30;
            xTo(x);
            yTo(y);
        });
    }

    gsap.from('.footer-social a', {
        opacity: 0,
        y: 10,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.06,
        scrollTrigger: {
            trigger: '.caviar-footer-area',
            start: 'top 90%'
        }
    });
})();

/* ---------------------
   [Master JavaScript]
   Template Name: Tourly - Tour & Travel Booking HTML Template
   Version: 1.0.0
   Author: Nano Theme
--------------------- */

"use strict";

window.addEventListener("DOMContentLoaded", function () {

    // 1.1.0 Hero Swiper Slide

    const heroSwiper = document.getElementById('heroSwiper');

    if (heroSwiper) {
        const slides = heroSwiper.querySelectorAll('.swiper-slide');
        const thumbnailImages = Array.from(slides).map(slide => {
            const bg = slide.style.backgroundImage;
            return bg.slice(5, -2);
        });

        new Swiper(heroSwiper, {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 30,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".hero-pagination",
                clickable: true,
                renderBullet: function (index, className) {
                    return `<span class="${className}" style="background-image: url('${thumbnailImages[index]}');"></span>`;
                },
            },
            navigation: {
                nextEl: '.hero-button-next',
                prevEl: '.hero-button-prev',
            },
            speed: 500,
            on: {
                init: function (swiper) {
                    const firstSlide = swiper.slides[swiper.activeIndex];
                    firstSlide.classList.add('active-slide');
                    animateSlide(firstSlide);
                },
                slideChangeTransitionStart: function (swiper) {
                    swiper.slides.forEach(slide => {
                        const heroContent = slide.querySelector('.hero-animated-content');
                        if (heroContent) {
                            heroContent.classList.remove('hero-animate');
                            heroContent.querySelectorAll('[data-fade-in-up]').forEach(el => {
                                el.style.opacity = '0';
                                el.style.transform = 'translateY(40px)';
                            });
                        }
                    });
                },
                slideChangeTransitionEnd: function (swiper) {
                    const activeSlide = swiper.slides[swiper.activeIndex];
                    activeSlide.classList.add('active-slide');
                    animateSlide(activeSlide);
                }
            }
        });

        function animateSlide(slide) {
            const heroContent = slide.querySelector('.hero-animated-content');
            if (!heroContent) return;

            heroContent.classList.add('hero-animate');

            heroContent.querySelectorAll('[data-fade-in-up]').forEach(el => {
                const delay = parseInt(el.getAttribute('data-animation-delay'), 10) || 0;

                el.style.opacity = '0';
                el.style.transform = 'translateY(40px)';

                setTimeout(() => {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                    el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
                }, delay);
            });
        }
    }

    // 1.2.0 Background Swiper Slide

    const backgroundSwiper = document.getElementById('backgroundSwiper');

    if (backgroundSwiper) {
        new Swiper(backgroundSwiper, {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 0,
            speed: 500,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: '.background-button-next',
                prevEl: '.background-button-prev',
            },
        });
    }

    // 1.3.0 Deals Swiper Slide

    const dealsSwiper = document.querySelector('.deals-swiper');

    if (dealsSwiper) {
        new Swiper(dealsSwiper, {
            loop: true,
            slidesPerView: 2,
            spaceBetween: 16,
            navigation: {
                nextEl: '.deals-button-next',
                prevEl: '.deals-button-prev',
            },
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            breakpoints: {
                320: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                },
                576: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                },
                992: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
                1400: {
                    slidesPerView: 4,
                    spaceBetween: 24,
                },
            },
        });
    }

    // 1.4.0 Testimonial Swiper Slide

    const testimonialSwiper = document.getElementById('testimonialSwiper');

    if (testimonialSwiper) {
        const isAvatarLayout = testimonialSwiper.dataset.testimonialLayout === 'avatar';
        /* rewind avoids loop clone bugs (empty track / slides stuck off-screen) */
        const testimonialConfig = {
            rewind: true,
            slidesPerView: 1,
            slidesPerGroup: 1,
            spaceBetween: 20,
            grabCursor: true,
            watchSlidesProgress: true,
            watchOverflow: true,
            autoplay: {
                delay: 4800,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
            },
            navigation: {
                nextEl: '.testimonial-button-next',
                prevEl: '.testimonial-button-prev',
            },
        };
        if (isAvatarLayout) {
            testimonialConfig.breakpoints = {
                992: { slidesPerView: 2, spaceBetween: 24 },
                1400: { slidesPerView: 2, spaceBetween: 28 },
            };
        } else {
            testimonialConfig.breakpoints = {
                768: {
                    slidesPerView: 'auto',
                    spaceBetween: 30,
                },
            };
        }
        testimonialConfig.observer = true;
        testimonialConfig.observeParents = true;
        testimonialConfig.observeSlideChildren = true;

        const testimonialInstance = new Swiper(testimonialSwiper, testimonialConfig);

        const relayoutTestimonials = () => {
            testimonialInstance.update();
        };
        requestAnimationFrame(() => {
            relayoutTestimonials();
            requestAnimationFrame(relayoutTestimonials);
        });
        window.addEventListener('load', relayoutTestimonials, { once: true });
        if (typeof ResizeObserver !== 'undefined') {
            const ro = new ResizeObserver(() => relayoutTestimonials());
            ro.observe(testimonialSwiper);
        }

        if (!isAvatarLayout) {
            const expandBreakpoint = 768;
            testimonialSwiper.querySelectorAll('.testimonial-card').forEach((slide) => {
                slide.addEventListener('click', () => {
                    if (window.innerWidth < expandBreakpoint) return;
                    testimonialSwiper.querySelectorAll('.testimonial-card').forEach((s) => {
                        s.classList.remove('slide-expand');
                    });
                    slide.classList.add('slide-expand');
                });
            });
        }
    }

    // 1.5.0 Premier Destination Swiper Slide

    const premierDestinationSwiper = document.getElementById('premierDestinationSwiper');

    if (premierDestinationSwiper) {
        new Swiper(premierDestinationSwiper, {
            loop: true,
            slidesPerView: 'auto',
            spaceBetween: 30,
            grabCursor: true,
            watchSlidesProgress: true,
            navigation: {
                nextEl: '.premier-destination-button-next',
                prevEl: '.premier-destination-button-prev',
            },
        });

        premierDestinationSwiper.querySelectorAll('.premier-destination-card').forEach(slide => {
            slide.addEventListener('click', () => {
                premierDestinationSwiper.querySelectorAll('.premier-destination-card').forEach(s => {
                    s.classList.remove('slide-expand');
                });
                slide.classList.add('slide-expand');
            });
        });
    }

    // 1.6.0 Testimonial Swiper Slide Two

    const testimonialSwiperTwo = document.getElementById('testimonialSwiperTwo');

    if (testimonialSwiperTwo) {
        new Swiper(testimonialSwiperTwo, {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 30,
            navigation: {
                nextEl: '.testimonial-button-next-two',
                prevEl: '.testimonial-button-prev-two',
            },
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
        });
    }

    // 1.7.0 Testimonial Swiper Slide Three

    const testimonialSwiperThree = document.getElementById('testimonialSwiperThree');

    if (testimonialSwiperThree) {
        new Swiper(testimonialSwiperThree, {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 30,
            navigation: {
                nextEl: '.testimonial-button-next-three',
                prevEl: '.testimonial-button-prev-three',
            },
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
        });
    }

    // 1.8.0 Follow Instagram Swiper Slide

    const followInstagramSwiper = document.getElementById('followInstagramSwiper');

    if (followInstagramSwiper) {
        new Swiper(followInstagramSwiper, {
            loop: true,
            slidesPerView: 8,
            spaceBetween: 10,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            breakpoints: {
                320: {
                    slidesPerView: 4,
                    spaceBetween: 10,
                },
                576: {
                    slidesPerView: 5,
                    spaceBetween: 10,
                },
                768: {
                    slidesPerView: 6,
                    spaceBetween: 20,
                },
                1200: {
                    slidesPerView: 8,
                    spaceBetween: 20,
                },
                1400: {
                    slidesPerView: 8,
                    spaceBetween: 30,
                },
            },
        });
    }

    // 1.9.0 Top Catagory Swiper Slide

    const topCatagorySwiper = document.getElementById('topCatagorySwiper');

    if (topCatagorySwiper) {
        new Swiper(topCatagorySwiper, {
            loop: true,
            spaceBetween: 24,
            slidesPerView: 6,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".top-catagory-pagination",
                clickable: true,
            },
            breakpoints: {
                320: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                },
                576: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 4,
                    spaceBetween: 16,
                },
                992: {
                    slidesPerView: 5,
                    spaceBetween: 20,
                },
                1200: {
                    slidesPerView: 6,
                    spaceBetween: 24,
                },
            },
        });
    }

    // 1.9.0 Top Catagory Swiper Slide

    const topCatagorySwiperTwo = document.getElementById('topCatagorySwiperTwo');

    if (topCatagorySwiperTwo) {
        new Swiper(topCatagorySwiperTwo, {
            loop: true,
            spaceBetween: 50,
            slidesPerView: 5,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".top-catagory-pagination",
                clickable: true,
            },
            breakpoints: {
                320: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                },
                576: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 4,
                    spaceBetween: 16,
                },
                992: {
                    slidesPerView: 5,
                    spaceBetween: 20,
                },
                1200: {
                    spaceBetween: 30,
                },
                1400: {
                    spaceBetween: 50,
                }
            },
        });
    }

    // 1.10.0 Video Gallery Swiper Slide

    const videoGallerySwiper = document.getElementById('videoGallerySwiper');

    if (videoGallerySwiper) {
        const slides = videoGallerySwiper.querySelectorAll('.swiper-slide');
        const thumbnailImages = Array.from(slides).map(slide => {
            const bg = slide.style.backgroundImage;
            return bg.slice(5, -1).replace(/["']/g, "");
        });

        new Swiper(videoGallerySwiper, {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 0,
            speed: 500,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".video-gallery-pagination",
                clickable: true,
                renderBullet: function (index, className) {
                    return `<span class="${className}" style="background-image: url('${thumbnailImages[index]}');"></span>`;
                },
            },
        });
    }

    // 1.11.0 Destination Details Swiper Slide

    const destinationDetailsSwiper = document.getElementById('destinationDetailsSwiper');

    if (destinationDetailsSwiper) {
        new Swiper(destinationDetailsSwiper, {
            loop: true,
            spaceBetween: 0,
            slidesPerView: 1,
            centeredSlides: true,
            speed: 500,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: '.destination-details-button-next',
                prevEl: '.destination-details-button-prev',
            },
        });
    }

    // 1.12.0 Hero Swiper Four

    const heroSwiperFour = document.getElementById('heroSwiperFour');

    if (heroSwiperFour) {
        new Swiper(heroSwiperFour, {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 10,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: '.background-button-next',
                prevEl: '.background-button-prev',
            },
        });
    }

    // 1.13.0 Destination Swiper

    const destinationSwiper = document.querySelector('.destination-swiper');

    if (destinationSwiper) {
        new Swiper('.destination-swiper', {
            loop: true,
            slidesPerView: 4,
            spaceBetween: 10,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            breakpoints: {
                320: {
                    slidesPerView: 1,
                    spaceBetween: 10,
                },
                576: {
                    slidesPerView: 1.5,
                    spaceBetween: 10,
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
                1200: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
                1400: {
                    slidesPerView: 4,
                    spaceBetween: 30,
                },
            },
        });
    }

    // 1.14.0 Testimonial Slider

    const testimonialSwiperFive = document.querySelector('.testimonial-swiper-five');

    if (testimonialSwiperFive) {
        new Swiper(testimonialSwiperFive, {
            loop: true,
            spaceBetween: 24,
            slidesPerView: 3,
            centeredSlides: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".testimonial-dots",
                clickable: true,
            },
            breakpoints: {
                320: {
                    slidesPerView: 1,
                    spaceBetween: 16,
                },
                576: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                },
                992: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
                1200: {
                    slidesPerView: 3,
                    spaceBetween: 24,
                },
            },
        });
    }

    // 1.15.0 Couple Destination Slider

    const coupleDestinationSlider = document.querySelector('.couple-destination-slider');

    if (coupleDestinationSlider) {
        new Swiper(coupleDestinationSlider, {
            loop: true,
            slidesPerView: 8,
            spaceBetween: 10,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: '.destination-details-button-next',
                prevEl: '.destination-details-button-prev',
            },
            breakpoints: {
                320: {
                    slidesPerView: 1.5,
                    spaceBetween: 10,
                },
                576: {
                    slidesPerView: 1.5,
                    spaceBetween: 10,
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
                991: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
                1200: {
                    slidesPerView: 4,
                    spaceBetween: 20,
                },
                1400: {
                    slidesPerView: 5,
                    spaceBetween: 30,
                },
            },
        });
    }

    // 1.15.0 Packages Slider

    const packagesSlider = document.getElementById('packagesSwiper');

    if (packagesSlider) {
        new Swiper(packagesSlider, {
            loop: true,
            slidesPerView: 5,
            spaceBetween: 10,
            centeredSlides: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: '.packages-button-next',
                prevEl: '.packages-button-prev',
            },
            breakpoints: {
                320: {
                    slidesPerView: 1.5,
                    spaceBetween: 10,
                },
                576: {
                    slidesPerView: 1.5,
                    spaceBetween: 10,
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 30,
                },
                991: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                },
                1200: {
                    slidesPerView: 4,
                    spaceBetween: 30,
                },
                1400: {
                    slidesPerView: 5,
                    spaceBetween: 30,
                },
            },
        });
    }

    // 1.16.0 Banner Slider

    const bannerSwiper = document.getElementById('bannerSwiper');

    if (bannerSwiper) {
        new Swiper(bannerSwiper, {
            loop: true,
            slidesPerView: 4,
            spaceBetween: 10,
            centeredSlides: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            breakpoints: {
                320: {
                    slidesPerView: 1.5,
                    spaceBetween: 10,
                },
                576: {
                    slidesPerView: 1.5,
                    spaceBetween: 10,
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 30,
                },
                991: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                },
                1200: {
                    slidesPerView: 4,
                    spaceBetween: 30,
                },
            },
        });
    }

    // 1.17.0 Popular Package Slider

    const popularPackageSwiper = document.getElementById('popularPackageSwiper');

    if (popularPackageSwiper) {
        new Swiper(popularPackageSwiper, {
            loop: true,
            slidesPerView: 3,
            spaceBetween: 10,
            navigation: {
                nextEl: '.packages-button-next',
                prevEl: '.packages-button-prev',
            },
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            breakpoints: {
                320: {
                    slidesPerView: 1,
                    spaceBetween: 10,
                },
                576: {
                    slidesPerView: 1.5,
                    spaceBetween: 10,
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 30,
                },
                991: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                },
            },
        });
    }

    // 1.18.0 Popular Package Slider

    const topTourCatagorySwiper = document.getElementById('topTourCatagorySwiper');

    if (topTourCatagorySwiper) {
        new Swiper(topTourCatagorySwiper, {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 30,
            navigation: {
                nextEl: '.tour-catagory-button-next',
                prevEl: '.tour-catagory-button-prev',
            },
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
        });
    }

    // 1.19.0 Testimonial Slider

    const testimonialSliderFive = document.getElementById('testimonialSliderFive');

    if (testimonialSliderFive) {
        const slides = testimonialSliderFive.querySelectorAll('.swiper-slide');
        const thumbnailImages = Array.from(slides).map(slide => {
            const bg = slide.style.backgroundImage;
            return bg.slice(5, -1).replace(/["']/g, "");
        });

        function updatePaginationInfo() {
            const spans = document.querySelectorAll('.testimonial-five-pagination span');
            const totalSpans = spans.length;

            const activeSpan = document.querySelector('.testimonial-five-pagination .swiper-pagination-bullet-active');
            let activeIndex = 0;

            if (activeSpan) {
                activeIndex = Array.from(spans).indexOf(activeSpan) + 1;
            }

            const currentFormatted = String(activeIndex).padStart(2, '0');
            const totalFormatted = String(totalSpans).padStart(2, '0');

            document.querySelector("#pagination-info .current-number").innerText = currentFormatted;
            document.querySelector("#pagination-info .total-number").innerText = totalFormatted;
        }

        updatePaginationInfo();

        const targetNode = document.querySelector('.testimonial-five-pagination');
        const config = {
            attributes: true,
            childList: true,
            subtree: true
        };

        const observer = new MutationObserver(() => {
            updatePaginationInfo();
        });

        if (targetNode) {
            observer.observe(targetNode, config);
        }

        new Swiper(testimonialSliderFive, {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 0,
            speed: 500,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".testimonial-five-pagination",
                clickable: true,
                renderBullet: function (index, className) {
                    return `<span class="${className}" style="background-image: url('${thumbnailImages[index]}');"></span>`;
                },
            },
        });
    }

    // 1.20.0 Top Catagory Slider

    const topCatagorySlider = document.getElementById('topCatagorySlider');

    if (topCatagorySlider) {
        new Swiper(topCatagorySlider, {
            loop: true,
            slidesPerView: 5,
            spaceBetween: 50,
            pagination: {
                el: '.top-catagory-pagination',
                clickable: true,
            },
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            breakpoints: {
                320: {
                    slidesPerView: 1.5,
                    spaceBetween: 10,
                },
                480: {
                    slidesPerView: 2,
                    spaceBetween: 10,
                },
                576: {
                    slidesPerView: 2.5,
                    spaceBetween: 30,
                },
                768: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                },
                992: {
                    slidesPerView: 4,
                    spaceBetween: 30,
                },
                1200: {
                    slidesPerView: 5,
                    spaceBetween: 40,
                },
                1400: {
                    slidesPerView: 5,
                    spaceBetween: 40,
                },
            },
        });
    }

    // 1.21.0 Hero Swiper Three

    const heroSwiperThree = document.getElementById('heroSwiperThree');

    if (heroSwiperThree) {
        new Swiper(heroSwiperThree, {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 20,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: '.hero-swiper-six-next',
                prevEl: '.hero-swiper-six-prev',
            },
        });
    }

    // 1.22.0 Background Swiper Two

    const backgroundSwiperTwo = document.getElementById('backgroundSwiperTwo');

    if (backgroundSwiperTwo) {
        const slides = backgroundSwiperTwo.querySelectorAll('.swiper-slide');

        const slideData = Array.from(slides).map(slide => {
            const bg = slide.style.backgroundImage.slice(5, -1).replace(/["']/g, "");
            const title = slide.querySelector("h3") ? slide.querySelector("h3").textContent : "";
            const subtitle = slide.querySelector("p") ? slide.querySelector("p").textContent : "";
            return {
                bg,
                title,
                subtitle
            };
        });

        new Swiper(backgroundSwiperTwo, {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 20,
            speed: 500,
            grabCursor: true,
            effect: "creative",
            creativeEffect: {
                prev: {
                    shadow: true,
                    translate: [0, 0, -400],
                },
                next: {
                    translate: ["100%", 0, 0],
                },
            },
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".background-swiper-two-pagination",
                clickable: true,
                renderBullet: function (index, className) {
                    const {
                        bg,
                        title,
                        subtitle
                    } = slideData[index];
                    return `<span class="${className}">
                            <span class="thumb" style="background-image: url('${bg}');"></span>
                            <span class="content">
                                <span class="title">${title}</span>
                                <span class="subtitle">${subtitle}</span>
                            </span>
                        </span>`;
                },
            },
            navigation: {
                nextEl: '.background-swiper-two-button-next',
                prevEl: '.background-swiper-two-button-prev',
            },
        });
    }

    // 1.23.0 Cruise Routes Swiper Slide

    const cruiseRoutesSwiper = document.getElementById('cruiseRoutesSwiper');

    if (cruiseRoutesSwiper) {
        new Swiper(cruiseRoutesSwiper, {
            loop: true,
            slidesPerView: 6,
            spaceBetween: 30,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".cruise-routes-swiper-pagination",
                type: "progressbar",
            },
            navigation: {
                nextEl: '.cruise-routes-swiper-next',
                prevEl: '.cruise-routes-swiper-prev',
            },
            breakpoints: {
                320: {
                    slidesPerView: 1.5,
                    spaceBetween: 10,
                },
                480: {
                    slidesPerView: 2.5,
                    spaceBetween: 10,
                },
                768: {
                    slidesPerView: 3.5,
                    spaceBetween: 30,
                },
                992: {
                    slidesPerView: 4.5,
                    spaceBetween: 30,
                },
                1200: {
                    slidesPerView: 5.5,
                    spaceBetween: 40,
                },
                1400: {
                    slidesPerView: 6,
                    spaceBetween: 40,
                },
            },
        });
    }

    // 1.24.0 Testimonial Swiper Slide Two

    const testimonialSwiperSix = document.getElementById('testimonialSwiperSix');

    if (testimonialSwiperSix) {
        new Swiper(testimonialSwiperSix, {
            loop: true,
            slidesPerView: 3,
            spaceBetween: 30,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: '.testimonial-six-next',
                prevEl: '.testimonial-six-prev',
            },
            breakpoints: {
                320: {
                    slidesPerView: 1,
                    spaceBetween: 10,
                },
                576: {
                    slidesPerView: 1.5,
                    spaceBetween: 30,
                },
                768: {
                    slidesPerView: 2,
                },
                992: {
                    slidesPerView: 3,
                },
            },
        });
    }


    // 1.25.0 Why Choose Slider

    const whyChooseSlider = document.getElementById('whyChooseSlider');

    if (whyChooseSlider) {
        new Swiper(whyChooseSlider, {
            loop: true,
            slidesPerView: 6,
            spaceBetween: 30,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".why-choose-slider-pagination",
                clickable: true,
            },
            breakpoints: {
                320: {
                    slidesPerView: 1,
                },
                480: {
                    slidesPerView: 2,
                },
                768: {
                    slidesPerView: 3,
                },
                992: {
                    slidesPerView: 4,
                },
                1400: {
                    slidesPerView: 5,
                },
                1700: {
                    slidesPerView: 6,
                },
            },
        });
    }

    // 1.26.0 Why Choose Slider Two

    const whyChooseSliderTwo = document.getElementById('whyChooseSliderTwo');

    if (whyChooseSliderTwo) {
        new Swiper(whyChooseSliderTwo, {
            loop: true,
            slidesPerView: 4,
            spaceBetween: 30,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".why-choose-slider-pagination",
                clickable: true,
            },
            breakpoints: {
                320: {
                    slidesPerView: 1,
                },
                576: {
                    slidesPerView: 1.5,
                },
                768: {
                    slidesPerView: 2,
                },
                992: {
                    slidesPerView: 3,
                },
                1200: {
                    slidesPerView: 4,
                    spaceBetween: 20,
                },
                1400: {
                    slidesPerView: 4,
                    spaceBetween: 30,
                }
            },
        });
    }

    // 1.27.0 Top Destination Swiper

    const topDestinationSwiper = document.getElementById('topDestinationSwiper');

    if (topDestinationSwiper) {
        new Swiper(topDestinationSwiper, {
            effect: "coverflow",
            grabCursor: true,
            centeredSlides: true,
            slidesPerView: 3,
            initialSlide: 2,
            coverflowEffect: {
                rotate: 40,
                stretch: -10,
                depth: 80,
                modifier: 1,
                slideShadows: true,
            },
            breakpoints: {
                320: {
                    slidesPerView: 1,
                },
                576: {
                    slidesPerView: 2,
                },
                768: {
                    slidesPerView: 3,
                },
                1400: {
                    slidesPerView: 5,
                },
            },
        });
    }

    // 1.28.0 Partner Swiper

    const partnerSwiper = document.getElementById('partnerSwiper');

    if (partnerSwiper) {
        new Swiper(partnerSwiper, {
            loop: true,
            slidesPerView: 6,
            spaceBetween: 30,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            breakpoints: {
                320: {
                    slidesPerView: 2,
                },
                480: {
                    slidesPerView: 3,
                },
                768: {
                    slidesPerView: 4,
                },
                992: {
                    slidesPerView: 5,
                },
                1200: {
                    slidesPerView: 6,
                },
                1400: {
                    slidesPerView: 6,
                }
            },
        });
    }

    // 1.29.0 Hero Slider Fifteen

    const heroSliderFifteen = document.getElementById('heroSliderFifteen');

    if (heroSliderFifteen) {
        const slides = heroSliderFifteen.querySelectorAll('.swiper-slide');
        const thumbnailImage = Array.from(slides).map(slide => {
            const bg = slide.style.backgroundImage;
            return bg.slice(5, -1).replace(/["']/g, "");
        });

        new Swiper(heroSliderFifteen, {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 30,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".hero-slider-fifteen-pagination",
                clickable: true,
                renderBullet: function (index, className) {
                    const slideNumber = (index + 1).toString().padStart(2, "0");

                    return `
                    <span class="${className}" 
                          style="background-image: url('${thumbnailImage[index]}');">
                        ${slideNumber}
                    </span>`;
                },
            },
            navigation: {
                nextEl: ".hero-slider-fifteen-button-next",
                prevEl: ".hero-slider-fifteen-button-prev",
            },
        });
    }

    // 1.30.0 Product Details Swiper

    const productDetailsSwiper = document.getElementById('productDetailsSwiper');

    if (productDetailsSwiper) {
        const slides = productDetailsSwiper.querySelectorAll('.swiper-slide');
        const thumbnailImage = Array.from(slides).map(slide => {
            const bg = slide.style.backgroundImage;
            return bg.slice(5, -1).replace(/["']/g, "");
        });

        new Swiper(productDetailsSwiper, {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 30,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: ".product-details-pagination",
                clickable: true,
                renderBullet: function (index, className) {
                    return `
                    <span class="${className}" 
                          style="background-image: url('${thumbnailImage[index]}');">
                    </span>`;
                },
            },
        });
    }

    // 1.31.0 Background Swiper

    const bgSwiper = document.getElementById('bgSwiper');

    if (bgSwiper) {
        new Swiper(bgSwiper, {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 30,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: ".bg-swiper-button-next",
                prevEl: ".bg-swiper-button-prev",
            },
        });
    }

    // 1.32.0 Hero Partner Swiper

    const heroPartnerSwiper = document.getElementById('heroPartnerSwiper');

    if (heroPartnerSwiper) {
        new Swiper(heroPartnerSwiper, {
            loop: true,
            slidesPerView: 5,
            spaceBetween: 30,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            breakpoints: {
                320: {
                    slidesPerView: 2,
                },
                480: {
                    slidesPerView: 3,
                },
                768: {
                    slidesPerView: 4,
                },
                1200: {
                    slidesPerView: 5,
                }
            },
        });
    }

    // 1.33.0 Hero Seventeen Swiper

    const heroSeventeenSwiper = document.getElementById('heroSeventeenSwiper');

    if (heroSeventeenSwiper) {
        new Swiper(heroSeventeenSwiper, {
            loop: true,
            slidesPerView: 1.5,
            spaceBetween: 30,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: ".hero-seventeen-swiper-button-next",
                prevEl: ".hero-seventeen-swiper-button-prev",
            },
            breakpoints: {
                320: {
                    slidesPerView: 1,
                },
                480: {
                    slidesPerView: 1.5,
                    spaceBetween: 30,
                },
                768: {
                    spaceBetween: 40,
                },
            },
        });
    }

    // 1.34.0 Hero Seventeen Swiper

    const testimonialSwiperEight = document.getElementById('testimonialSwiperEight');

    if (testimonialSwiperEight) {
        const slides = testimonialSwiperEight.querySelectorAll('.swiper-slide');
        const thumbnailImage = Array.from(slides).map(slide => {
            const bg = slide.style.backgroundImage;
            return bg.slice(5, -1).replace(/["']/g, "");
        });

        new Swiper(testimonialSwiperEight, {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 30,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: ".testimonial-swiper-eight-button-next",
                prevEl: ".testimonial-swiper-eight-button-prev",
            },
            pagination: {
                el: ".testimonial-eight-pagination",
                clickable: true,
                renderBullet: function (index, className) {
                    return `
                        <span class="${className}">
                            <img src="${thumbnailImage[index]}" alt="thumb" />
                        </span>
                    `;
                },
            },
        });
    }

});
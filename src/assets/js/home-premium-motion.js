import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";
import { initStarfishCursor } from "./magiccursor-starfish.js";

gsap.registerPlugin(ScrollTrigger, SplitText);

const SKIP_IMG_SRC = /logo\.png|logo-light|logo-three|favicon|shape\.png|50-off|404\.png|405\.png|cloud\.png|building\.png|tree\.png|plane\.svg|trolley\.svg/i;

function isRtlDocument() {
    return document.documentElement.getAttribute("dir") === "rtl";
}

function shouldEnhanceImg(img) {
    const src = img.getAttribute("src") || img.src || "";
    if (SKIP_IMG_SRC.test(src)) return false;
    if (img.closest(".footer-logo")) return false;
    if (img.closest(".sf-footer-logo-link")) return false;
    if (img.closest(".footer-section")) return false;
    if (img.closest("header")) return false;
    if (img.closest(".preloader")) return false;
    if (img.closest(".offcanvas")) return false;
    if (img.closest(".search-form-popup")) return false;
    if (img.closest(".navbar-brand")) return false;
    if (img.classList.contains("no-helaly-motion")) return false;
    return true;
}

/**
 * Inner pages ship without motion-reveal / motion-title / sf-photo-zoom on every block.
 * Mirror the homepage behaviour site-wide for body.helaly-premium.
 */
function applyHelalyPremiumEnhancements() {
    const root = document.getElementById("smooth-content");
    if (!root) return;

    root.querySelectorAll(".breadcrumb-section.jarallax, .footer-wrapper.jarallax").forEach((el) => {
        el.classList.add("sf-photo-zoom-bg");
    });

    root.querySelectorAll(".trip-card").forEach((card) => {
        const first = card.firstElementChild;
        if (!first || first.tagName !== "IMG") return;
        const wrap = document.createElement("div");
        wrap.className = "motion-reveal sf-photo-zoom";
        wrap.setAttribute("data-cursor", "-opaque");
        card.insertBefore(wrap, first);
        wrap.appendChild(first);
    });

    root.querySelectorAll(".team-thumb").forEach((thumb) => {
        if (thumb.classList.contains("motion-reveal")) return;
        if (!thumb.querySelector(":scope > img")) return;
        thumb.classList.add("motion-reveal", "sf-photo-zoom");
        thumb.setAttribute("data-cursor", "-opaque");
    });

    root.querySelectorAll(".about-thumbnail .first-img, .about-thumbnail .third-img").forEach((el) => {
        if (el.classList.contains("motion-reveal")) return;
        if (!el.querySelector(":scope > img")) return;
        el.classList.add("motion-reveal", "sf-photo-zoom");
        el.setAttribute("data-cursor", "-opaque");
    });

    root.querySelectorAll(".about-thumbnail .second-img").forEach((el) => {
        el.classList.add("sf-photo-zoom");
        el.setAttribute("data-cursor", "-opaque");
    });

    root.querySelectorAll(".swiper-slide").forEach((slide) => {
        const img = slide.querySelector(":scope > img");
        if (!img || slide.children.length !== 1) return;
        if (slide.classList.contains("motion-reveal") || slide.classList.contains("sf-photo-zoom")) return;
        if (slide.closest("#destinationDetailsSwiper")) {
            slide.classList.add("sf-photo-zoom");
            slide.setAttribute("data-cursor", "-opaque");
            return;
        }
        slide.classList.add("motion-reveal", "sf-photo-zoom");
        slide.setAttribute("data-cursor", "-opaque");
    });

    root.querySelectorAll("img").forEach((img) => {
        if (!shouldEnhanceImg(img)) return;
        const parent = img.parentElement;
        if (!parent || parent.classList.contains("motion-reveal")) return;
        /* Seaflow FAQ / bundle decorations: single img in .shape-1 / .shape-2 — no curtain reveal */
        if (parent.classList.contains("shape-1") || parent.classList.contains("shape-2")) return;
        const children = [...parent.children];
        if (children.length !== 1 || children[0] !== img) return;
        const tag = parent.tagName;
        if (tag !== "DIV" && tag !== "FIGURE" && tag !== "A") return;
        parent.classList.add("motion-reveal", "sf-photo-zoom");
        parent.setAttribute("data-cursor", "-opaque");
    });

    const titleSelectors = [
        ".breadcrumb-content h1",
        ".feature-section-2 .section-title h2",
        ".section-heading h2",
        "h2.faq-title",
        ".tour-details-header h2.mb-3",
        ".happy-content h2",
    ];
    titleSelectors.forEach((sel) => {
        root.querySelectorAll(sel).forEach((el) => {
            if (el.classList.contains("motion-title")) return;
            el.classList.add("motion-title");
            el.setAttribute("data-cursor", "-opaque");
        });
    });

    root.querySelectorAll(".tour-details-section h2").forEach((el) => {
        if (el.classList.contains("motion-title")) return;
        if (el.closest(".average-rating")) return;
        if (el.closest(".search-form-popup")) return;
        el.classList.add("motion-title");
        el.setAttribute("data-cursor", "-opaque");
    });
}

/** Photo zoom on touch / no-hover: activate while block is in viewport (scroll). */
function initSfPhotoZoomOnScroll() {
    if (!document.body.classList.contains("helaly-premium")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const fineHover =
        window.matchMedia("(hover: hover)").matches &&
        window.matchMedia("(pointer: fine)").matches;
    if (fineHover) return;

    const targets = document.querySelectorAll(".sf-photo-zoom, .sf-photo-zoom-bg");
    if (!targets.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                entry.target.classList.toggle("is-sf-zoom-active", entry.isIntersecting);
            });
        },
        {
            root: null,
            rootMargin: "-10% 0px -10% 0px",
            threshold: 0,
        }
    );

    targets.forEach((el) => observer.observe(el));
}

function revealMotionRevealsStatic() {
    document.querySelectorAll(".motion-reveal").forEach((container) => {
        const image = container.querySelector("img");
        gsap.set(container, { autoAlpha: 1, xPercent: 0 });
        if (image) {
            gsap.set(image, { xPercent: 0 });
            gsap.set(image, { clearProps: "transform" });
        }
        gsap.set(container, { clearProps: "transform" });
    });
}

function initMotionReveals() {
    document.querySelectorAll(".motion-reveal").forEach((container) => {
        const image = container.querySelector("img");
        if (!image) return;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: container,
                start: "top 88%",
                toggleActions: "play none none none",
            },
        });
        tl.set(container, { autoAlpha: 1 });
        tl.from(container, {
            xPercent: -100,
            duration: 1,
            ease: "power2.out",
        });
        tl.from(
            image,
            {
                xPercent: 100,
                scale: 1,
                duration: 1,
                ease: "power2.out",
            },
            "<"
        );
        tl.set(image, { clearProps: "transform" });
    });
}

/** Seaflow footer: staggered entrance (ScrollTrigger), matches premium section feel */
function initFooterSeaflowMotion() {
    const section = document.querySelector(".footer-section");
    const wrapper = section?.querySelector(".footer-widget-wrapper");
    if (!wrapper || !section) return;

    const textItem = wrapper.querySelector(".footer-text-item");
    const mid = wrapper.querySelector(".footer-mid-item");
    const box = wrapper.querySelector(".footer-box-item");
    const bottom = wrapper.querySelector(".footer-bottom");

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: wrapper,
            start: "top 88%",
            toggleActions: "play none none none",
        },
    });

    const topShapeImg = section.querySelector(".top-shape img");
    if (topShapeImg) {
        tl.from(topShapeImg, { autoAlpha: 0, y: -18, duration: 0.65, ease: "power2.out" }, 0);
    }

    if (textItem) {
        const h2 = textItem.querySelector("h2");
        const spanWrap = textItem.querySelector(":scope > span");
        if (h2) {
            tl.from(h2, { x: -44, autoAlpha: 0, duration: 0.85, ease: "power3.out" }, 0);
        }
        if (spanWrap) {
            tl.from(spanWrap, { x: 44, autoAlpha: 0, duration: 0.85, ease: "power3.out" }, 0.1);
        }
    }

    if (mid) {
        tl.from(mid, { y: 52, autoAlpha: 0, duration: 0.8, ease: "power3.out" }, "-=0.48");
    }

    if (box) {
        tl.from(
            box,
            {
                y: 56,
                autoAlpha: 0,
                scale: 0.97,
                duration: 0.88,
                ease: "power3.out",
            },
            "-=0.42"
        );
    }

    if (bottom) {
        tl.from(bottom, { y: 28, autoAlpha: 0, duration: 0.58, ease: "power2.out" }, "-=0.32");
    }
}

function initMotionTitles() {
    const titles = document.querySelectorAll(".motion-title");
    if (!titles.length) return;

    /* Per-character SplitText breaks Arabic (and other cursive scripts). */
    if (isRtlDocument()) {
        titles.forEach((element) => {
            const delay = element.dataset.delay ? parseFloat(element.dataset.delay) : 0;
            gsap.from(element, {
                scrollTrigger: {
                    trigger: element,
                    start: "top 88%",
                    toggleActions: "play none none none",
                },
                autoAlpha: 0,
                y: 28,
                duration: 0.85,
                ease: "power2.out",
                delay,
            });
        });
        return;
    }

    titles.forEach((element) => {
        const delay = element.dataset.delay ? parseFloat(element.dataset.delay) : 0;

        const split = new SplitText(element, {
            type: "lines,words,chars",
            linesClass: "split-line",
        });

        gsap.set(element, { perspective: 400 });
        gsap.set(split.chars, {
            opacity: 0,
            x: 50,
        });

        gsap.to(split.chars, {
            scrollTrigger: {
                trigger: element,
                start: "top 88%",
                toggleActions: "play none none none",
            },
            x: 0,
            y: 0,
            rotateX: 0,
            opacity: 1,
            duration: 1,
            ease: "back.out(1.2)",
            stagger: 0.02,
            delay,
        });
    });
}

function boot() {
    if (!document.body.classList.contains("helaly-premium")) return;
    applyHelalyPremiumEnhancements();
    initSfPhotoZoomOnScroll();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        revealMotionRevealsStatic();
        return;
    }

    initMotionReveals();
    requestAnimationFrame(() => ScrollTrigger.refresh());

    document.fonts.ready.then(() => {
        initMotionTitles();
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            initFooterSeaflowMotion();
        }

        if (window.matchMedia("(min-width: 992px) and (pointer: fine)").matches) {
            initStarfishCursor();
        }

        requestAnimationFrame(() => ScrollTrigger.refresh());
        setTimeout(() => ScrollTrigger.refresh(), 120);
    });
}

/**
 * Deferred scripts run at document.readyState "interactive" before DOMContentLoaded.
 * ScrollSmoother is created in gsap-animation.js on DOMContentLoaded (after an await).
 * Running this boot on the next macrotask after DOMContentLoaded lets ScrollTrigger align with the smoother.
 */
function schedulePremiumMotionBoot() {
    const start = () => {
        setTimeout(boot, 0);
    };
    if (document.readyState === "complete") {
        start();
    } else {
        document.addEventListener("DOMContentLoaded", start, { once: true });
    }
}

schedulePremiumMotionBoot();

window.addEventListener("load", () => {
    if (!document.body.classList.contains("helaly-premium")) return;
    requestAnimationFrame(() => ScrollTrigger.refresh());
});

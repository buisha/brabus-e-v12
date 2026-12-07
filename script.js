
"use strict";

/* =====================================================
   BRABUS E V12 — COMPLETE JAVASCRIPT
   W210 / W211 / W212
===================================================== */


/* 01. SELECT ELEMENTS */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const languageToggle = document.getElementById("languageToggle");

const backToTop = document.getElementById("backToTop");
const currentYear = document.getElementById("currentYear");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const lightboxCount = document.getElementById("lightboxCount");

/* IMPORTANT: Declared only once */
const generationSelect = document.getElementById("generationSelect");

const compareImage = document.getElementById("compareImage");
const compareKicker = document.getElementById("compareKicker");
const compareTitle = document.getElementById("compareTitle");
const compareDescription = document.getElementById("compareDescription");
const comparePower = document.getElementById("comparePower");
const compareTorque = document.getElementById("compareTorque");
const compareSpeed = document.getElementById("compareSpeed");
const compareWarning = document.getElementById("compareWarning");

const galleryItems = Array.from(
    document.querySelectorAll(".gallery-item")
);

const galleryImages = galleryItems.map((item) => ({
    src: item.dataset.full || item.querySelector("img")?.src || "",
    alt: item.querySelector("img")?.alt || "BRABUS E V12"
}));


/* 02. SETTINGS */

let currentLanguage = "ka";
let currentGalleryIndex = 0;
let previousFocus = null;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* 03. GENERATION DATABASE */

const generationData = {

    w210: {
        name: "BRABUS E V12 W210",
        kicker: "SECOND GENERATION · 1996",

        titleKa: "BRABUS E V12 W210",
        titleEn: "BRABUS E V12 W210",

        descriptionKa:
            "1996 წლის W210 E V12 ეფუძნებოდა Mercedes-Benz E-Class-ს. მას ჰქონდა 7.3S V12 ძრავა, 582 HP და 772 Nm ბრუნვის მომენტი.",

        descriptionEn:
            "The 1996 W210 E V12 was based on the Mercedes-Benz E-Class. It featured a 7.3S V12 engine, producing 582 HP and 772 Nm of torque.",

        power: "582 HP",
        torque: "772 Nm",
        speed: "330 km/h",

        image:
            "https://avatars.mds.yandex.net/get-verba/997355/2a00000184e65a6e8366419fe039cc44c275/cattouchretcr",

        warningKa:
            "W210-ის 330 კმ/სთ მაქსიმალური სიჩქარე ელექტრონულად იყო შეზღუდული.",

        warningEn:
            "The W210's 330 km/h top speed was electronically limited."
    },


    w211: {
        name: "BRABUS E V12 W211",
        kicker: "THIRD GENERATION · 2003",

        titleKa: "BRABUS E V12 W211",
        titleEn: "BRABUS E V12 W211",

        descriptionKa:
            "6.3-ლიტრიანი V12 Twin-Turbo, 640 HP და 1,026 Nm. W211-მა 2005 წელს Nardò-ს ტრასაზე 350 კმ/სთ-ს გადააჭარბა.",

        descriptionEn:
            "A 6.3-litre V12 twin-turbo producing 640 HP and 1,026 Nm. The W211 exceeded 350 km/h at Nardò in 2005.",

        power: "640 HP",
        torque: "1,026 Nm",
        speed: "350+ km/h",

        image:
            "https://www.planetcarsz.com/assets/uploads/images/VEICULOS/M/MERCEDES_BENZ/2005_MERCEDES_BENZ_E_BRABUS_V12_BITURBO/MERCEDES_BENZ_E_BRABUS_V12_BITURBO_2005_2.jpg",

        warningKa:
            "ეს არის ჩვენი მთავარი მოდელი — W211 E V12.",

        warningEn:
            "This is the main model of this archive — W211 E V12."
    },


    w212: {
        name: "BRABUS E V12 W212",
        kicker: "FOURTH GENERATION · 2009",

        titleKa: "BRABUS E V12 W212",
        titleEn: "BRABUS E V12 W212",

        descriptionKa:
            "One of Ten ვერსია: 6.3 R V12 Biturbo, 800 HP და გამოქვეყნებული 1,100 Nm ბრუნვის მომენტი.",

        descriptionEn:
            "The One of Ten version: 6.3 R V12 Biturbo, 800 HP and a published torque figure of 1,100 Nm.",

        power: "800 HP",
        torque: "1,100 Nm",
        speed: "370 km/h",

        image:
            "https://photo-voiture.motorlegend.com/hd/brabus-e-v12-one-of-ten-58019.jpg",

        warningKa:
            "370 კმ/სთ არის BRABUS-ის მიერ გამოქვეყნებული გამოთვლითი მაქსიმალური სიჩქარე. წარმოებული იყო 10 ავტომობილი.",

        warningEn:
            "370 km/h is the calculated top speed published by BRABUS. Production was limited to ten vehicles."
    }

};


/* 04. LANGUAGE SYSTEM */

function getSavedLanguage() {
    try {
        const saved = localStorage.getItem("brabus-language");

        if (saved === "ka" || saved === "en") {
            return saved;
        }
    } catch (error) {
        console.warn("Could not load saved language.");
    }

    return "ka";
}


function setLanguage(language) {
    if (!["ka", "en"].includes(language)) return;

    currentLanguage = language;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-ka][data-en]").forEach((element) => {
        const text = element.getAttribute(`data-${language}`);

        if (text !== null) {
            element.innerHTML = text;
        }
    });

    if (languageToggle) {
        languageToggle.textContent =
            language === "ka" ? "EN" : "KA";
    }

    try {
        localStorage.setItem("brabus-language", language);
    } catch (error) {
        console.warn("Could not save language.");
    }

    renderComparison();
    closeMenu();
}


if (languageToggle) {
    languageToggle.addEventListener("click", () => {
        setLanguage(currentLanguage === "ka" ? "en" : "ka");
    });
}


/* 05. MOBILE NAVIGATION */

function openMenu() {
    if (!menuToggle || !mainNav) return;

    menuToggle.setAttribute("aria-expanded", "true");
    mainNav.classList.add("open");
    document.body.classList.add("menu-open");
}


function closeMenu() {
    if (!menuToggle || !mainNav) return;

    menuToggle.setAttribute("aria-expanded", "false");
    mainNav.classList.remove("open");
    document.body.classList.remove("menu-open");
}


function toggleMenu() {
    if (!mainNav) return;

    mainNav.classList.contains("open")
        ? closeMenu()
        : openMenu();
}


if (menuToggle) {
    menuToggle.addEventListener("click", toggleMenu);
}


document.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", closeMenu);
});


document.addEventListener("click", (event) => {
    if (!mainNav || !menuToggle) return;

    const clickedMenu = mainNav.contains(event.target);
    const clickedButton = menuToggle.contains(event.target);

    if (
        mainNav.classList.contains("open") &&
        !clickedMenu &&
        !clickedButton
    ) {
        closeMenu();
    }
});


/* 06. CURRENT YEAR */

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* 07. SCROLL ANIMATIONS */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach((element) => {
        element.classList.add("visible");
    });

}


/* 08. ANIMATED COUNTERS */

function formatNumber(value, decimals = 0) {
    return new Intl.NumberFormat("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    }).format(value);
}


function animateCounter(element) {
    if (element.dataset.started === "true") return;

    element.dataset.started = "true";

    const target = Number(element.dataset.count);

    if (!Number.isFinite(target)) return;

    const decimals = (
        element.dataset.count.split(".")[1] || ""
    ).length;

    if (reducedMotion) {
        element.textContent = formatNumber(target, decimals);
        return;
    }

    const duration = 1500;
    const startTime = performance.now();

    function updateCounter(currentTime) {
        const progress = Math.min(
            (currentTime - startTime) / duration,
            1
        );

        const eased = 1 - Math.pow(1 - progress, 4);
        const value = target * eased;

        element.textContent = formatNumber(value, decimals);

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = formatNumber(target, decimals);
        }
    }

    requestAnimationFrame(updateCounter);
}


const counters = document.querySelectorAll("[data-count]");

if ("IntersectionObserver" in window) {

    const counterObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );

    counters.forEach((counter) => {
        counterObserver.observe(counter);
    });

} else {

    counters.forEach(animateCounter);

}


/* 09. ACTIVE NAVIGATION */

const navigationLinks = document.querySelectorAll(".nav-link");

const navigationSections = Array.from(navigationLinks)
    .map((link) => {
        const href = link.getAttribute("href");

        if (!href || !href.startsWith("#")) return null;

        return document.querySelector(href);
    })
    .filter(Boolean);


if ("IntersectionObserver" in window) {

    const navigationObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                navigationLinks.forEach((link) => {
                    link.classList.remove("active");
                });

                const activeLink = document.querySelector(
                    `.nav-link[href="#${entry.target.id}"]`
                );

                if (activeLink) {
                    activeLink.classList.add("active");
                }
            });
        },
        {
            rootMargin: "-25% 0px -65% 0px",
            threshold: 0
        }
    );

    navigationSections.forEach((section) => {
        navigationObserver.observe(section);
    });

}


/* 10. BACK TO TOP */

function updateBackToTop() {
    if (!backToTop) return;

    if (window.scrollY > 450) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }
}


window.addEventListener("scroll", updateBackToTop, {
    passive: true
});


if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "instant" : "smooth"
        });
    });
}


/* 11. GALLERY */

function updateLightbox() {
    if (!lightboxImage || !lightboxCount) return;

    const photo = galleryImages[currentGalleryIndex];

    if (!photo) return;

    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.alt;

    const current = String(
        currentGalleryIndex + 1
    ).padStart(2, "0");

    const total = String(
        galleryImages.length
    ).padStart(2, "0");

    lightboxCount.textContent = `${current} / ${total}`;
}


function openLightbox(index) {
    if (!lightbox || galleryImages.length === 0) return;
    if (index < 0 || index >= galleryImages.length) return;

    previousFocus = document.activeElement;
    currentGalleryIndex = index;

    updateLightbox();

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.classList.add("lightbox-open");

    if (lightboxClose) {
        lightboxClose.focus();
    }
}


function closeLightbox() {
    if (!lightbox) return;

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.classList.remove("lightbox-open");

    if (lightboxImage) {
        lightboxImage.removeAttribute("src");
    }

    if (
        previousFocus &&
        typeof previousFocus.focus === "function"
    ) {
        previousFocus.focus();
    }
}


function nextGalleryImage() {
    if (!galleryImages.length) return;

    currentGalleryIndex =
        (currentGalleryIndex + 1) % galleryImages.length;

    updateLightbox();
}


function previousGalleryImage() {
    if (!galleryImages.length) return;

    currentGalleryIndex =
        (currentGalleryIndex - 1 + galleryImages.length) %
        galleryImages.length;

    updateLightbox();
}


galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => {
        openLightbox(index);
    });
});


if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
}

if (lightboxPrev) {
    lightboxPrev.addEventListener("click", previousGalleryImage);
}

if (lightboxNext) {
    lightboxNext.addEventListener("click", nextGalleryImage);
}


if (lightbox) {
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });
}


/* 12. GALLERY KEYBOARD CONTROLS */

document.addEventListener("keydown", (event) => {
    const galleryOpen = lightbox?.classList.contains("active");

    if (!galleryOpen) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        nextGalleryImage();
    }

    if (event.key === "ArrowLeft") {
        previousGalleryImage();
    }
});


/* 13. COMPARISON SYSTEM
   generationSelect is already declared at the top.
   DO NOT declare it again here.
*/


function renderComparison() {
    if (!generationSelect) return;

    const selected = generationSelect.value;
    const model = generationData[selected];

    if (!model) return;

    if (compareKicker) {
        compareKicker.textContent = model.kicker;
    }

    if (compareTitle) {
        compareTitle.textContent =
            currentLanguage === "ka"
                ? model.titleKa
                : model.titleEn;
    }

    if (compareDescription) {
        compareDescription.textContent =
            currentLanguage === "ka"
                ? model.descriptionKa
                : model.descriptionEn;
    }

    if (comparePower) {
        comparePower.textContent = model.power;
    }

    if (compareTorque) {
        compareTorque.textContent = model.torque;
    }

    if (compareSpeed) {
        compareSpeed.textContent = model.speed;
    }

    if (compareWarning) {
        compareWarning.textContent =
            currentLanguage === "ka"
                ? model.warningKa
                : model.warningEn;
    }

    if (compareImage) {
        compareImage.hidden = false;
        compareImage.alt = model.name;
        compareImage.dataset.failed = "false";

        const oldFallback = compareImage.parentElement?.querySelector(
            ".image-fallback"
        );

        if (oldFallback) {
            oldFallback.remove();
        }

        compareImage.src = model.image;
    }
}


if (generationSelect) {
    generationSelect.addEventListener("change", renderComparison);
}


/* 14. IMAGE FALLBACK */

function showImageFallback(image, message) {
    const parent = image.parentElement;

    if (!parent) return;

    if (parent.querySelector(".image-fallback")) return;

    parent.style.position = "relative";
    parent.style.background =
        "radial-gradient(circle at center,#233328,#0a100c)";

    const fallback = document.createElement("div");

    fallback.className = "image-fallback";
    fallback.textContent = message;

    Object.assign(fallback.style, {
        position: "absolute",
        inset: "0",
        display: "grid",
        placeItems: "center",
        padding: "20px",
        color: "#aab9ad",
        fontSize: "10px",
        fontWeight: "800",
        letterSpacing: "2px",
        textAlign: "center"
    });

    parent.appendChild(fallback);
}


document.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => {
        if (image.dataset.failed === "true") return;

        image.dataset.failed = "true";
        image.hidden = true;

        showImageFallback(
            image,
            currentLanguage === "ka"
                ? "ფოტო მიუწვდომელია"
                : "IMAGE UNAVAILABLE"
        );
    });
});


/* 15. WINDOW RESIZE */

window.addEventListener("resize", () => {
    if (window.innerWidth > 850) {
        closeMenu();
    }
});


/* 16. INITIALIZE WEBSITE */

function initializeWebsite() {
    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    if (generationSelect) {
        generationSelect.value = "w211";
    }

    setLanguage(getSavedLanguage());

    renderComparison();
    updateBackToTop();

    console.log(
        "%c BRABUS E V12 ",
        "background:#145a3a;color:#ffffff;font-size:17px;font-weight:bold;padding:9px 15px;"
    );

    console.log(
        "%c Website loaded successfully.",
        "color:#63a982;font-size:12px;"
    );
}


initializeWebsite();


/* =====================================================
   END OF BRABUS E V12 JAVASCRIPT
===================================================== */

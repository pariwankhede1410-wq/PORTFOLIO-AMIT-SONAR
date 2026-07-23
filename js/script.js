/* ==========================================================
                    LOADER
========================================================== */

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hide");
    }, 800);
});

/* ==========================================================
                    CURSOR GLOW
========================================================== */

const cursor = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
    if (!cursor) return;

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});

/* ==========================================================
                    STICKY NAVBAR
========================================================== */

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});

/* ==========================================================
                    MOBILE MENU
========================================================== */

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger && navMenu) {

    hamburger.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        hamburger.classList.toggle("active");

    });

    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");

            hamburger.classList.remove("active");

        });

    });

}

/* ==========================================================
                ACTIVE NAVIGATION
========================================================== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/* ==========================================================
                SMOOTH SCROLL
========================================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});

/* ==========================================================
                    TYPING EFFECT
========================================================== */

const typingElement = document.getElementById("typing");

const words = [

    "Environment Artist",

    "Blender Expert",

    "Unreal Engine Artist",

    "Lighting Specialist",

    "Product Visualizer"

];

let wordIndex = 0;

let charIndex = 0;

let deleting = false;

function typingAnimation() {

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent = currentWord.substring(0, charIndex);

        charIndex++;

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typingAnimation, 1400);

            return;

        }

    } else {

        typingElement.textContent = currentWord.substring(0, charIndex);

        charIndex--;

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typingAnimation, deleting ? 45 : 95);

}

typingAnimation();

/* ==========================================================
                    SCROLL REVEAL
========================================================== */

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {

    const trigger = window.innerHeight * 0.85;

    revealElements.forEach(el => {

        const top = el.getBoundingClientRect().top;

        if (top < trigger) {

            el.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/* ==========================================================
                PROGRESS BAR ANIMATION
========================================================== */

const progressBars = document.querySelectorAll(".progress-fill");

let progressPlayed = false;

function animateProgress() {

    const skills = document.getElementById("skills");

    if (!skills || progressPlayed) return;

    if (skills.getBoundingClientRect().top < window.innerHeight - 150) {

        progressBars.forEach(bar => {

            const width = bar.style.width;

            bar.style.width = "0";

            setTimeout(() => {

                if (bar.classList.contains("blender")) bar.style.width = "98%";
                if (bar.classList.contains("unreal")) bar.style.width = "95%";
                if (bar.classList.contains("substance")) bar.style.width = "88%";
                if (bar.classList.contains("lighting")) bar.style.width = "92%";
                if (bar.classList.contains("animation")) bar.style.width = "84%";
                if (bar.classList.contains("rendering")) bar.style.width = "93%";

            }, 150);

        });

        progressPlayed = true;

    }

}

window.addEventListener("scroll", animateProgress);

animateProgress();
/* ==========================================================
                    COPY TO CLIPBOARD
========================================================== */

const copyButtons = document.querySelectorAll(".copy-btn");
const toast = document.querySelector(".toast");

copyButtons.forEach(button => {

    button.addEventListener("click", async () => {

        const text = button.dataset.copy;

        try {

            await navigator.clipboard.writeText(text);

            if (toast) {

                toast.classList.add("show");

                setTimeout(() => {

                    toast.classList.remove("show");

                }, 2200);

            }

            button.innerHTML = '<i class="fa-solid fa-check"></i>';

            setTimeout(() => {

                button.innerHTML = '<i class="fa-solid fa-copy"></i>';

            }, 1800);

        } catch (err) {

            console.error(err);

        }

    });

});

/* ==========================================================
                    BACK TO TOP
========================================================== */

const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {

    if (!backToTop) return;

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/* ==========================================================
                    HERO PARALLAX
========================================================== */

const heroImage = document.querySelector(".artist-image");

const circle1 = document.querySelector(".circle-1");
const circle2 = document.querySelector(".circle-2");
const circle3 = document.querySelector(".circle-3");

document.addEventListener("mousemove", (e) => {

    const x = (e.clientX - window.innerWidth / 2) / 40;
    const y = (e.clientY - window.innerHeight / 2) / 40;

    if (heroImage) {

        heroImage.style.transform =
            `translate(${x}px, ${y}px)`;

    }

    if (circle1) {

        circle1.style.transform =
            `translate(${x * 0.5}px, ${y * 0.5}px) rotate(${window.scrollY * 0.02}deg)`;

    }

    if (circle2) {

        circle2.style.transform =
            `translate(${x * 0.8}px, ${y * 0.8}px) rotate(${-window.scrollY * 0.02}deg)`;

    }

    if (circle3) {

        circle3.style.transform =
            `translate(${x * 1.2}px, ${y * 1.2}px) rotate(${window.scrollY * 0.015}deg)`;

    }

});

/* ==========================================================
                FLOATING CARD TILT
========================================================== */

const floatingCards = document.querySelectorAll(".floating-card");

floatingCards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 12;

        const rotateX = ((y / rect.height) - 0.5) * -12;

        card.style.transform =
            `perspective(700px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-10px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});

/* ==========================================================
                PROJECT CARD EFFECT
========================================================== */

const projects = document.querySelectorAll(".project-card");

projects.forEach(project => {

    project.addEventListener("mousemove", e => {

        const rect = project.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        project.style.background = `
        radial-gradient(
            circle at ${x}px ${y}px,
            rgba(91,140,255,.18),
            rgba(17,24,39,.85) 55%
        )`;

    });

    project.addEventListener("mouseleave", () => {

        project.style.background = "";

    });

});

/* ==========================================================
                    NAVBAR BLUR
========================================================== */

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 80) {

        header.style.backdropFilter = "blur(18px)";

    } else {

        header.style.backdropFilter = "blur(0px)";

    }

});

/* ==========================================================
                HERO FADE ON SCROLL
========================================================== */

const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    if (!hero) return;

    const scroll = window.scrollY;

    hero.style.opacity = 1 - scroll / 900;

});

/* ==========================================================
                    PREVENT IMAGE DRAG
========================================================== */

document.querySelectorAll("img").forEach(img => {

    img.draggable = false;

});

/* ==========================================================
                    KEYBOARD SHORTCUTS
========================================================== */

document.addEventListener("keydown", e => {

    if (e.key === "Home") {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }

});

/* ==========================================================
                    CONSOLE MESSAGE
========================================================== */

console.log(
`%c
Amit Sonar Portfolio

Designed & Developed with HTML, CSS & JavaScript

`,
"color:#5B8CFF;font-size:16px;font-weight:bold;"
);

/* ==========================================================
                    INITIALIZE
========================================================== */

window.addEventListener("DOMContentLoaded", () => {

    revealOnScroll();

    animateProgress();

});
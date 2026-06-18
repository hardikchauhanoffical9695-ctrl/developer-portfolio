/*=========================================
    PRELOADER
=========================================*/

window.addEventListener("load", () => {
    const loader = document.getElementById("preloader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
        loader.style.transition = "0.8s";
    }, 1200);
});

/*=========================================
    LIVE CLOCK & DATE
=========================================*/

function updateClock() {

    const now = new Date();

    const time = now.toLocaleTimeString();
    const date = now.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

    const timeBox = document.getElementById("time");
    const dateBox = document.getElementById("date");

    if (timeBox) timeBox.innerHTML = time;
    if (dateBox) dateBox.innerHTML = date;
}

setInterval(updateClock, 1000);
updateClock();

/*=========================================
    TYPING EFFECT
=========================================*/

const typingElement = document.getElementById("typing-text");

const words = [
    "Web Developer",
    "Python Programmer",
    "C++ Developer",
    "Frappe Framework Learner",
    "Software Engineering Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {

    if (!typingElement) return;

    let currentWord = words[wordIndex];

    if (!deleting) {
        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentWord.length) {
            deleting = true;
            setTimeout(typingEffect, 1400);
            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(
        typingEffect,
        deleting ? 50 : 100
    );
}

typingEffect();

/*=========================================
    COUNTER ANIMATION
=========================================*/

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    function updateCounter() {

        const target =
            +counter.getAttribute("data-target");

        const current =
            +counter.innerText;

        const increment =
            Math.ceil(target / 80);

        if (current < target) {
            counter.innerText =
                current + increment;

            setTimeout(updateCounter, 30);

        } else {
            counter.innerText = target;
        }
    }

    updateCounter();
});

/*=========================================
    SCROLL PROGRESS BAR
=========================================*/

window.addEventListener("scroll", () => {

    const scrollTop =
        document.documentElement.scrollTop;

    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / height) * 100;

    const progressBar =
        document.getElementById("progress-bar");

    if (progressBar)
        progressBar.style.width =
        progress + "%";
});

/*=========================================
    CUSTOM CURSOR
=========================================*/

const cursor =
    document.querySelector(".cursor");

document.addEventListener(
    "mousemove",
    (e) => {

        if (!cursor) return;

        cursor.style.left =
            e.clientX + "px";

        cursor.style.top =
            e.clientY + "px";
    }
);

/*=========================================
    SCROLL REVEAL ANIMATION
=========================================*/

const revealElements =
    document.querySelectorAll(
        ".about-card, .project-card, .stat-card, .timeline-item, .tech-item"
    );

function revealOnScroll() {

    revealElements.forEach(item => {

        const top =
            item.getBoundingClientRect().top;

        const visible =
            window.innerHeight - 80;

        if (top < visible) {
            item.style.opacity = "1";
            item.style.transform =
                "translateY(0px)";
        }
    });
}

revealElements.forEach(item => {
    item.style.opacity = "0";
    item.style.transform =
        "translateY(50px)";
    item.style.transition =
        "0.8s ease";
});

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();

/*=========================================
    MOBILE MENU
=========================================*/

const menuBtn =
    document.querySelector(".menu-btn");

const navLinks =
    document.querySelector(".nav-links");

if (menuBtn && navLinks) {

    menuBtn.addEventListener(
        "click",
        () => {

            navLinks.classList.toggle(
                "showMenu"
            );
        }
    );
}

/*=========================================
    TECH ICON HOVER GLOW
=========================================*/

const techItems =
    document.querySelectorAll(
        ".tech-item"
    );

techItems.forEach(item => {

    item.addEventListener(
        "mouseenter",
        () => {

            item.style.boxShadow =
                "0 0 30px rgba(56,189,248,.35)";
        }
    );

    item.addEventListener(
        "mouseleave",
        () => {

            item.style.boxShadow =
                "";
        }
    );
});

/*=========================================
    PARALLAX PHOTO EFFECT
=========================================*/

const photo =
    document.querySelector(".photo-ring");

document.addEventListener(
    "mousemove",
    (e) => {

        if (!photo) return;

        const x =
            (window.innerWidth / 2 - e.pageX) / 40;

        const y =
            (window.innerHeight / 2 - e.pageY) / 40;

        photo.style.transform =
            `rotateY(${x}deg) rotateX(${-y}deg)`;
    }
);

/*=========================================
    PARTICLE BACKGROUND
=========================================*/

const canvas =
    document.getElementById("particles");

if (canvas) {

    const ctx =
        canvas.getContext("2d");

    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;

    let particles = [];

    class Particle {

        constructor() {

            this.x =
                Math.random() *
                canvas.width;

            this.y =
                Math.random() *
                canvas.height;

            this.size =
                Math.random() * 2 + 1;

            this.speedX =
                (Math.random() - 0.5) * 1;

            this.speedY =
                (Math.random() - 0.5) * 1;
        }

        update() {

            this.x += this.speedX;
            this.y += this.speedY;

            if (
                this.x > canvas.width
            ) this.x = 0;

            if (
                this.x < 0
            ) this.x = canvas.width;

            if (
                this.y > canvas.height
            ) this.y = 0;

            if (
                this.y < 0
            ) this.y = canvas.height;
        }

        draw() {

            ctx.beginPath();
            ctx.arc(
                this.x,
                this.y,
                this.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                "rgba(56,189,248,0.8)";

            ctx.fill();
        }
    }

    function initParticles() {

        particles = [];

        for (
            let i = 0;
            i < 100;
            i++
        ) {
            particles.push(
                new Particle()
            );
        }
    }

    function connectParticles() {

        for (
            let a = 0;
            a < particles.length;
            a++
        ) {

            for (
                let b = a;
                b < particles.length;
                b++
            ) {

                let dx =
                    particles[a].x -
                    particles[b].x;

                let dy =
                    particles[a].y -
                    particles[b].y;

                let distance =
                    dx * dx + dy * dy;

                if (
                    distance < 12000
                ) {

                    ctx.beginPath();

                    ctx.strokeStyle =
                        "rgba(139,92,246,0.08)";

                    ctx.lineWidth = 1;

                    ctx.moveTo(
                        particles[a].x,
                        particles[a].y
                    );

                    ctx.lineTo(
                        particles[b].x,
                        particles[b].y
                    );

                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        particles.forEach(
            particle => {
                particle.update();
                particle.draw();
            }
        );

        connectParticles();

        requestAnimationFrame(
            animateParticles
        );
    }

    initParticles();
    animateParticles();

    window.addEventListener(
        "resize",
        () => {
            canvas.width =
                window.innerWidth;

            canvas.height =
                window.innerHeight;

            initParticles();
        }
    );
}

/*=========================================
    ACTIVE NAV LINK
=========================================*/

const sections =
    document.querySelectorAll("section");

const navItems =
    document.querySelectorAll(
        ".nav-links a"
    );

window.addEventListener(
    "scroll",
    () => {

        let current = "";

        sections.forEach(sec => {

            const sectionTop =
                sec.offsetTop - 150;

            if (
                pageYOffset >= sectionTop
            ) {
                current =
                    sec.getAttribute("id");
            }
        });

        navItems.forEach(link => {

            link.classList.remove(
                "active"
            );

            if (
                link.getAttribute(
                    "href"
                ) === "#" + current
            ) {
                link.classList.add(
                    "active"
                );
            }
        });
    }
);

console.log(
    "%c🚀 Shubham Lashkari Portfolio Loaded Successfully!",
    "color:#38bdf8;font-size:16px;font-weight:bold;"
);

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });


    // PROFESSIONAL TITLE TYPING ANIMATION

    const typingText = document.getElementById("typing-text");

    const titles = [
        "Software Developer",
        "Web Applications Engineer",
        "IT Systems Specialist"
    ];

    let titleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeAnimation() {

        const currentTitle = titles[titleIndex];

        if (!deleting) {

            // TYPE LETTERS
            typingText.textContent = currentTitle.substring(
                0,
                characterIndex + 1
            );

            characterIndex++;

            // Finished typing
            if (characterIndex === currentTitle.length) {

                deleting = true;

                setTimeout(typeAnimation, 1800);
                return;
            }

            setTimeout(typeAnimation, 100);

        } else {

            // DELETE LETTERS IN REVERSE
            typingText.textContent = currentTitle.substring(
                0,
                characterIndex - 1
            );

            characterIndex--;

            // Finished deleting
            if (characterIndex === 0) {

                deleting = false;

                titleIndex = (titleIndex + 1) % titles.length;

                setTimeout(typeAnimation, 400);
                return;
            }

            setTimeout(typeAnimation, 55);
        }
    }

    // Start animation
    typeAnimation();

});


/* =====================================
   CV REQUEST MODAL FUNCTIONALITY
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const cvModal = document.getElementById("cvModal");
    const openButtons = document.querySelectorAll("[data-cv-modal-open]");
    const closeButtons = document.querySelectorAll("[data-cv-modal-close]");

    const cvForm = document.getElementById("cvRequestForm");
    const whatsappButton = document.getElementById("cvWhatsAppBtn");
    const emailButton = document.getElementById("cvEmailBtn");

    if (!cvModal || !cvForm) return;

    // Your contact details
    const yourWhatsApp = "254757973948";
    const yourEmail = "mikekipchumba112@gmail.com";

    // Open modal
    function openCvModal(event) {
        event.preventDefault();

        cvModal.classList.add("active");
        cvModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("cv-modal-open");

        setTimeout(function () {
            document.getElementById("cvName").focus();
        }, 200);
    }

    // Close modal
    function closeCvModal() {
        cvModal.classList.remove("active");
        cvModal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("cv-modal-open");
    }

    // Open buttons
    openButtons.forEach(function (button) {
        button.addEventListener("click", openCvModal);
    });

    // Close buttons and overlay
    closeButtons.forEach(function (button) {
        button.addEventListener("click", closeCvModal);
    });

    // Close using Escape key
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && cvModal.classList.contains("active")) {
            closeCvModal();
        }
    });

    // Collect and validate request details
    function getRequestDetails() {

        if (!cvForm.reportValidity()) {
            return null;
        }

        const name = document.getElementById("cvName").value.trim();
        const email = document.getElementById("cvEmail").value.trim();
        const reason = document.getElementById("cvReason").value.trim();

        return { name, email, reason };
    }

    // WhatsApp request
    whatsappButton.addEventListener("click", function () {

        const details = getRequestDetails();

        if (!details) return;

        const message =
            "Hello Kipchumba Mike Chirchir,\n\n" +
            "I would like to request your CV.\n\n" +
            "Name: " + details.name + "\n" +
            "Email: " + details.email + "\n" +
            "Company / Reason: " + details.reason + "\n\n" +
            "Kindly review my request and share your CV if approved.\n\n" +
            "Thank you.";

        const whatsappUrl =
            "https://wa.me/" + yourWhatsApp +
            "?text=" + encodeURIComponent(message);

        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });

    // Email request
    emailButton.addEventListener("click", function () {

        const details = getRequestDetails();

        if (!details) return;

        const subject = "CV Request - " + details.name;

        const body =
            "Hello Kipchumba Mike Chirchir,\n\n" +
            "I would like to request your CV.\n\n" +
            "Name: " + details.name + "\n" +
            "Email: " + details.email + "\n" +
            "Company / Reason: " + details.reason + "\n\n" +
            "Kindly review my request and share your CV if approved.\n\n" +
            "Thank you.";

        const mailtoUrl =
            "mailto:" + yourEmail +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(body);

        window.location.href = mailtoUrl;
    });

});


// Automatic scroll reveal animation
document.addEventListener("DOMContentLoaded", function () {

    const elements = document.querySelectorAll(
        ".section-heading, .about-content, .about-stat, " +
        ".skill-card, .project-card, .experience-card, " +
        ".contact-item, .languages-card, .experience-cv"
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        elements.forEach(element => {
            element.classList.add("show-content");
        });
        return;
    }

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show-content");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    elements.forEach(element => {
        element.classList.add("reveal-on-scroll");
        observer.observe(element);
    });

});

// Underline the selected navigation link
document.addEventListener("DOMContentLoaded", function () {

    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {

        link.addEventListener("click", function () {

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");

        });

    });

});


(function () {
    'use strict';

    const CONFIG = {
        enabled: true,
        autoDates: true,
        startMD: '12-01',
        endMD: '01-07',
        snow: true,
        hat: true,
        lights: true,
        greeting: true,
        message: 'Happy New Year 2027! 🎄🎉'
    };

    function pad(n) {
        return (n < 10 ? '0' : '') + n;
    }

    function inRange() {
        const d = new Date();
        const md = pad(d.getMonth() + 1) + '-' + pad(d.getDate());

        return CONFIG.startMD <= CONFIG.endMD
            ? md >= CONFIG.startMD && md <= CONFIG.endMD
            : md >= CONFIG.startMD || md <= CONFIG.endMD;
    }

    const query = (location.search.match(/[?&]festive=(on|off)/) || [])[1];
    
    const active = query
        ? query === 'on'
        : CONFIG.enabled && (!CONFIG.autoDates || inRange());

    if (!active) return;

    const css = `
        #festive-snow {
            position: fixed;
            inset: 0;
            z-index: 45;
            pointer-events: none;
        }

       

        .festive-toast {
            position: fixed;
            top: 85px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 9998;
            display: flex;
            align-items: center;
            gap: 12px;
            max-width: calc(100% - 30px);
            padding: 13px 16px;
            background: #101f32;
            border: 1px solid #35d399;
            border-radius: 30px;
            color: #f5f8fc;
            font-size: 14px;
            font-weight: 600;
            box-shadow: 0 10px 35px rgba(0,0,0,.4);
            animation: festiveIn .6s ease both;
            transition: opacity .5s ease;
        }

        .festive-toast.hide {
            opacity: 0;
        }

        .festive-toast button {
            border: none;
            background: transparent;
            color: #35d399;
            font-size: 23px;
            cursor: pointer;
        }

        @keyframes festiveIn {
            from {
                opacity: 0;
                transform: translate(-50%, -20px);
            }
            to {
                opacity: 1;
                transform: translate(-50%, 0);
            }
        }

        .festive-hat {
            position: absolute;
            top: -19px;
            left: -7px;
            width: 30px;
            height: 28px;
            z-index: 10;
            pointer-events: none;
            transform: rotate(-15deg);
        }

        .festive-toggle {
            position: fixed;
            left: 18px;
            bottom: 18px;
            z-index: 9997;
            width: 45px;
            height: 45px;
            border-radius: 50%;
            border: 1px solid rgba(53,211,153,.5);
            background: #101f32;
            color: #35d399;
            font-size: 21px;
            cursor: pointer;
            box-shadow: 0 5px 20px rgba(0,0,0,.3);
        }

        @media (max-width: 600px) {
            .festive-toast {
                top: 65px;
                font-size: 12px;
                padding: 10px 12px;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .festive-lights,
            .festive-toast {
                animation: none;
            }
        }
    `;

    function addStyles() {
        const style = document.createElement('style');
        style.id = 'festive-style';
        style.textContent = css;
        document.head.appendChild(style);
    }

    function addHat() {
        const logo = document.querySelector(
            '.logo .mark, .logo-mark, .logo-icon'
        );

        if (!logo || logo.querySelector('.festive-hat')) return;

        logo.style.position = 'relative';

        const hat = document.createElement('span');
        hat.className = 'festive-hat';
        hat.setAttribute('aria-hidden', 'true');

        hat.innerHTML = `
            <svg viewBox="0 0 40 36" width="100%" height="100%">
                <path d="M6 26C7 12 17 3 29 6C25 12 27 19 32 26Z"
                    fill="#e52b2b"/>
                <rect x="3" y="23" width="31" height="9"
                    rx="4.5" fill="white"/>
                <circle cx="31" cy="7" r="5" fill="white"/>
            </svg>
        `;

        logo.appendChild(hat);
    }

    function addLights() {
        const lights = document.createElement('div');
        lights.className = 'festive-lights';
        lights.setAttribute('aria-hidden', 'true');
        document.body.appendChild(lights);
    }

    function greet() {
        if (sessionStorage.getItem('festiveGreeted')) return;

        sessionStorage.setItem('festiveGreeted', '1');

        const toast = document.createElement('div');
        toast.className = 'festive-toast';
        toast.setAttribute('role', 'status');

        const message = document.createElement('span');
        message.textContent = CONFIG.message;

        const close = document.createElement('button');
        close.type = 'button';
        close.textContent = '×';
        close.setAttribute('aria-label', 'Close greeting');

        toast.appendChild(message);
        toast.appendChild(close);
        document.body.appendChild(toast);

        close.addEventListener('click', function () {
            toast.remove();
        });

        setTimeout(function () {
            toast.classList.add('hide');

            setTimeout(function () {
                toast.remove();
            }, 600);
        }, 9000);
    }

    function startSnow() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const canvas = document.createElement('canvas');
        canvas.id = 'festive-snow';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d');

        let W = 0;
        let H = 0;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);
        let flakes = [];
        let running = true;
        let time = 0;
        let animationId = null;

        function makeFlake(initial) {
            return {
                x: Math.random() * W,
                y: initial ? Math.random() * H : -10,
                r: 1.5 + Math.random() * 3,
                speed: 0.5 + Math.random() * 1.2,
                phase: Math.random() * 6.28,
                sway: 0.3 + Math.random() * 0.8,
                alpha: 0.5 + Math.random() * 0.5
            };
        }

        function resize() {
            W = window.innerWidth;
            H = window.innerHeight;

            canvas.width = W * dpr;
            canvas.height = H * dpr;
            canvas.style.width = W + 'px';
            canvas.style.height = H + 'px';

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const count = Math.max(25, Math.min(80, Math.round(W / 16)));

            while (flakes.length < count) {
                flakes.push(makeFlake(true));
            }

            flakes.length = count;
        }

        function draw() {
            if (!running) return;

            ctx.clearRect(0, 0, W, H);
            time += 0.01;

            flakes.forEach(function (f, i) {
                f.y += f.speed;
                f.x += Math.sin(time * f.sway + f.phase) * 0.5;

                ctx.beginPath();
                ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255,255,255,${f.alpha})`;
                ctx.fill();

                if (f.y > H + 10) {
                    flakes[i] = makeFlake(false);
                }
            });

            animationId = requestAnimationFrame(draw);
        }

        resize();
        window.addEventListener('resize', resize);

        const button = document.createElement('button');
        button.className = 'festive-toggle';
        button.type = 'button';
        button.textContent = '❄';
        button.setAttribute('aria-label', 'Turn snow off');

        function setSnow(on) {
            running = on;
            canvas.style.display = on ? 'block' : 'none';
            button.style.opacity = on ? '1' : '.55';
            button.setAttribute(
                'aria-label',
                on ? 'Turn snow off' : 'Turn snow on'
            );

            try {
                localStorage.setItem('festiveSnow', on ? 'on' : 'off');
            } catch (e) {}

            if (on) {
                cancelAnimationFrame(animationId);
                animationId = requestAnimationFrame(draw);
            } else {
                cancelAnimationFrame(animationId);
            }
        }

        button.addEventListener('click', function () {
            setSnow(!running);
        });

        document.body.appendChild(button);

        let saved = null;

        try {
            saved = localStorage.getItem('festiveSnow');
        } catch (e) {}

        setSnow(saved !== 'off');
    }

    function init() {
        addStyles();

        if (CONFIG.hat) addHat();
        if (CONFIG.lights) addLights();
        if (CONFIG.snow) startSnow();

        if (CONFIG.greeting) {
            setTimeout(greet, 1200);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();

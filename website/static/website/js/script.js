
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



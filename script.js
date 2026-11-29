// ANTHONY'S PORTFOLIO JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

    const menuButton = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    // CHECK THAT THE MENU ELEMENTS EXIST
    if (menuButton && navLinks) {

        // OPEN AND CLOSE HAMBURGER MENU
        menuButton.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuButton.innerHTML = isOpen ? "✕" : "☰";

            menuButton.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );

            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        // CLOSE MENU WHEN A LINK IS CLICKED
        const links = navLinks.querySelectorAll("a");

        links.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuButton.innerHTML = "☰";

                menuButton.setAttribute("aria-expanded", "false");

            });

        });

    }

    // AUTOMATIC FOOTER YEAR
    const footer = document.querySelector("footer p");

    if (footer) {
        footer.innerHTML =
            `© ${new Date().getFullYear()} Anthony Obumneme Umeh. All Rights Reserved.`;
    }

});

// CONTACT FORM - SEND MESSAGE THROUGH WHATSAPP
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("visitor-name").value;
        const email = document.getElementById("visitor-email").value;
        const message = document.getElementById("visitor-message").value;

        // Replace this with your WhatsApp number
        const whatsappNumber = "2348104368857";

        const whatsappMessage =
            `Hello Anthony!\n\n` +
            `My name is: ${name}\n` +
            `My email is: ${email}\n\n` +
            `Message: ${message}`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, "_blank");
    });
}

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// WEBSITE LOADING SCREEN

window.addEventListener("load", function() {

    const loader = document.getElementById("page-loader");

    if (loader) {
        loader.classList.add("hide-loader");
    }

});

// BACK TO TOP FUNCTIONALITY

const backToTopButton = document.getElementById("back-to-top");

if (backToTopButton) {

    window.addEventListener("scroll", function() {

        if (window.scrollY > 400) {
            backToTopButton.classList.add("show");
        } else {
            backToTopButton.classList.remove("show");
        }

    });

    backToTopButton.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

/* HERO TYPING ANIMATION */

const typingText = document.getElementById("typing-text");

if (typingText) {

    const words = [
        "Frontend Developer",
        "Software Engineering Student",
        "Web Developer",
        "Creative Developer"
    ];

    let wordIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        if (deleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        typingText.textContent =
            currentWord.substring(0, characterIndex);

        let speed = deleting ? 60 : 100;

        if (!deleting && characterIndex === currentWord.length) {
            deleting = true;
            speed = 1500;
        } else if (deleting && characterIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 500;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();
}

// FAQ ACCORDION

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove("active");
            }
        });

        item.classList.toggle("active");
    });
});
// Mobile navigation menu
var header = document.querySelector("header");
var menuButton = document.querySelector(".menu-toggle");

function closeMenu() {
    header.classList.remove("nav-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
}

if (header && menuButton) {
    menuButton.addEventListener("click", function () {
        if (header.classList.contains("nav-open")) {
            closeMenu();
        } else {
            header.classList.add("nav-open");
            menuButton.setAttribute("aria-expanded", "true");
            menuButton.setAttribute("aria-label", "Close navigation menu");
        }
    });

    var navLinks = header.querySelectorAll(".nav_links a");

    for (var i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener("click", closeMenu);
    }

    document.addEventListener("click", function (event) {
        if (header.classList.contains("nav-open") && !header.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 700) {
            closeMenu();
        }
    });
}

// Contact form validation
var contactForm = document.querySelector(".contact form");

if (contactForm) {
    var nameField = contactForm.querySelector("#name");
    var messageField = contactForm.querySelector("#message");
    var formStatus = contactForm.querySelector("#form-status");

    contactForm.addEventListener("submit", function (event) {
        if (nameField.value.trim() === "") {
            nameField.setCustomValidity("Please enter your name.");
        } else {
            nameField.setCustomValidity("");
        }

        if (messageField.value.trim().length < 10) {
            messageField.setCustomValidity("Please enter a message of at least 10 characters.");
        } else {
            messageField.setCustomValidity("");
        }

        if (!contactForm.checkValidity()) {
            event.preventDefault();
            contactForm.reportValidity();
            return;
        }

        event.preventDefault();
        formStatus.textContent = "Thank you for your message! I will get back to you as soon as possible.";
    });

    nameField.addEventListener("input", function () {
        nameField.setCustomValidity("");
    });

    messageField.addEventListener("input", function () {
        messageField.setCustomValidity("");
    });
}

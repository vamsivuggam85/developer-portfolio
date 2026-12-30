"use strict";


/* ================= MOBILE MENU ================= */

const menuButton = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

function closeMenu() {

    if (!menuButton || !navLinks) {
        return;
    }

    navLinks.classList.remove("active");

    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");

    menuButton.textContent = "☰";
}

if (menuButton && navLinks) {

    menuButton.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuButton.textContent = isOpen ? "✕" : "☰";

    });


    // Close menu when a navigation link is clicked.

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", closeMenu);

    });


    // Close menu when clicking outside it.

    document.addEventListener("click", function (event) {

        if (
            !navLinks.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {
            closeMenu();
        }

    });


    // Close menu when Escape is pressed.

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            navLinks.classList.contains("active")
        ) {
            closeMenu();
            menuButton.focus();
        }

    });


    // Reset mobile menu when switching to desktop.

    window.addEventListener("resize", function () {

        if (window.innerWidth > 800) {
            closeMenu();
        }

    });

}


/* ================= DARK / LIGHT THEME ================= */

const themeButton = document.getElementById("theme-btn");

const themeStorageKey = "kv-portfolio-theme";


function applyTheme(theme) {

    const isDark = theme === "dark";

    document.body.classList.toggle(
        "dark-theme",
        isDark
    );

    if (themeButton) {

        themeButton.textContent = isDark ? "☀" : "☾";

        themeButton.setAttribute(
            "aria-label",
            isDark
                ? "Switch to light theme"
                : "Switch to dark theme"
        );

        themeButton.setAttribute(
            "aria-pressed",
            String(isDark)
        );

        themeButton.title = isDark
            ? "Switch to light theme"
            : "Switch to dark theme";

    }

    const themeColor = document.querySelector(
        'meta[name="theme-color"]'
    );

    if (themeColor) {

        themeColor.setAttribute(
            "content",
            isDark ? "#0b1120" : "#ffffff"
        );

    }

}


// Use light mode by default.
// Restore saved preference when available.

let savedTheme = "light";

try {

    const storedTheme = localStorage.getItem(themeStorageKey);

    if (storedTheme === "dark" || storedTheme === "light") {
        savedTheme = storedTheme;
    }

} catch (error) {

    // Continue normally if localStorage is unavailable.

}

applyTheme(savedTheme);


if (themeButton) {

    themeButton.addEventListener("click", function () {

        const isDark = document.body.classList.contains(
            "dark-theme"
        );

        const newTheme = isDark ? "light" : "dark";

        applyTheme(newTheme);

        try {

            localStorage.setItem(
                themeStorageKey,
                newTheme
            );

        } catch (error) {

            // Theme still works without localStorage.

        }

    });

}


/* ================= ACTIVE NAVIGATION ================= */

const navigationLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
);

const navigationSections = Array.from(navigationLinks)
    .map(function (link) {

        return document.getElementById(
            link.getAttribute("href").substring(1)
        );

    })
    .filter(Boolean);


function updateActiveNavigation() {

    let currentSection = "home";

    const scrollPosition = window.scrollY + 150;

    navigationSections.forEach(function (section) {

        if (section.offsetTop <= scrollPosition) {
            currentSection = section.id;
        }

    });

    // Highlight contact when the user reaches the page bottom.

    if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5
    ) {
        currentSection = "contact";
    }

    navigationLinks.forEach(function (link) {

        const isActive =
            link.getAttribute("href") === "#" + currentSection;

        link.classList.toggle("active", isActive);

        if (isActive) {

            link.setAttribute("aria-current", "location");

        } else {

            link.removeAttribute("aria-current");

        }

    });

}


let scrollScheduled = false;

window.addEventListener(
    "scroll",
    function () {

        if (!scrollScheduled) {

            window.requestAnimationFrame(function () {

                updateActiveNavigation();

                scrollScheduled = false;

            });

            scrollScheduled = true;

        }

    },
    { passive: true }
);

window.addEventListener("resize", updateActiveNavigation);

updateActiveNavigation();


/* ================= PROJECT LINKS ================= */

// All project links are handled directly in index.html.

// PROJECT 01: CAB BOOKING MINI-SYSTEM
// https://github.com/vamsivkrishnavamsi/cabbooking-api

// PROJECT 02: EMPLOYEE MANAGEMENT SYSTEM
// Replace YOUR_EMPLOYEE_PROJECT_GITHUB_URL in index.html
// with your actual Employee Management System repository URL.

// PROJECT 03: TASK MANAGEMENT SYSTEM
// Live Demo:
// https://vamsivuggam85.github.io/Task-Manager/

// Source Code:
// https://github.com/vamsivuggam85/Task-Manager

// PROJECT 04: SMART GROOMING PREDICTION
// https://github.com/vamsivuggam85/smartgroompredection

// No project modal or popup is required.


/* ================= CONTACT FORM ================= */

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("form-status");

if (contactForm) {

    const submitButton = contactForm.querySelector(
        'button[type="submit"]'
    );

    contactForm.addEventListener("submit", function () {

        if (submitButton) {

            submitButton.disabled = true;
            submitButton.textContent = "Sending...";

        }

        if (formStatus) {

            formStatus.textContent =
                "Submitting your message...";

        }

        // Do not use event.preventDefault().
        // Allow the browser to submit the form normally.

    });


    // Restore the button when returning to the portfolio.

    window.addEventListener("pageshow", function () {

        if (submitButton) {

            submitButton.disabled = false;
            submitButton.textContent = "Send Message →";

        }

        if (formStatus) {

            formStatus.textContent = "";

        }

    });

}


/* ================= CURRENT YEAR ================= */

const yearElement = document.getElementById("current-year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


"use strict";

/* ================= MOBILE MENU ================= */

const menuButton = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("active");

        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });

    // Close the mobile menu when a navigation link is clicked.
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation");
        });
    });

    // Close the menu when the user clicks outside it.
    document.addEventListener("click", function (event) {
        if (
            !navLinks.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {
            navLinks.classList.remove("active");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation");
        }
    });
}


/* ================= DARK / LIGHT THEME ================= */

const themeButton = document.getElementById("theme-btn");

if (themeButton) {

    // Set the correct icon when the page loads.
    const startsDark = document.body.classList.contains("dark-theme");

    themeButton.textContent = startsDark ? "☀️" : "🌙";

    themeButton.setAttribute(
        "aria-label",
        startsDark ? "Switch to light theme" : "Switch to dark theme"
    );

    themeButton.addEventListener("click", function () {
        const isDark = document.body.classList.toggle("dark-theme");

        themeButton.textContent = isDark ? "☀️" : "🌙";

        themeButton.setAttribute(
            "aria-label",
            isDark ? "Switch to light theme" : "Switch to dark theme"
        );
    });
}


/* ================= PROJECT LINKS ================= */

// All project links are handled directly in index.html.

// PROJECT 01: CAB BOOKING MINI-SYSTEM
// GitHub:
// https://github.com/vamsivuggam85/cabbooking-api

// PROJECT 02: TASK MANAGEMENT SYSTEM
// Live Application:
// https://vamsivuggam85.github.io/Task-Manager/

// GitHub Source Code:
// https://github.com/vamsivuggam85/Task-Manager

// PROJECT 03: SMART GROOMING PREDICTION
// GitHub:
// https://github.com/vamsivuggam85/smartgroompredection

// No project modal or popup is required.
// HTML anchor tags handle all project navigation.


/* ================= CONTACT FORM ================= */

// IMPORTANT:
// Do not use event.preventDefault() here.
// The browser must submit the form to FormSubmit using the action
// attribute defined in index.html.

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function () {

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        // Let the browser submit the form normally.
        // Do not reset the form or prevent submission here.
    });
}


/* ================= CURRENT YEAR ================= */

const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

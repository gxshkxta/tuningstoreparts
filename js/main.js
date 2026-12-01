/* ============================================================
   TUNINGSTOREPARTS — MAIN
   Background init + nav toggle + submenu логика
   ============================================================ */

(function () {
    "use strict";

    /* ------------------------------------------------------------
       1. BACKGROUND SYSTEM
       ------------------------------------------------------------ */
    function initBackground() {
        var bgLayer = document.querySelector(".site-background");
        if (!bgLayer) return;

        if (!SITE_CONFIG || SITE_CONFIG.showBackground !== true) {
            document.body.classList.remove("has-background");
            bgLayer.style.display = "none";
            return;
        }

        document.body.classList.add("has-background");
        bgLayer.style.display = "";
        bgLayer.style.backgroundImage = "url('" + SITE_CONFIG.backgroundImage + "')";
    }

    /* ------------------------------------------------------------
       2. MOBILE NAV TOGGLE
       ------------------------------------------------------------ */
    function initMobileNav() {
        var toggle = document.querySelector(".nav-toggle");
        var nav = document.querySelector(".main-nav");
        if (!toggle || !nav) return;

        toggle.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            var isOpen = nav.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });

        document.addEventListener("click", function (e) {
            if (!nav.classList.contains("is-open")) return;
            if (nav.contains(e.target) || toggle.contains(e.target)) return;
            nav.classList.remove("is-open");
            toggle.setAttribute("aria-expanded", "false");
        });

        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                if (window.matchMedia("(max-width: 768px)").matches) {
                    setTimeout(function () {
                        nav.classList.remove("is-open");
                        toggle.setAttribute("aria-expanded", "false");
                    }, 50);
                }
            });
        });
    }

    /* ------------------------------------------------------------
       3. SUBMENU (вертикални менюта)
       ------------------------------------------------------------ */
    function initSubmenus() {
        var submenuItems = document.querySelectorAll(".nav-item.has-submenu");

        submenuItems.forEach(function (item) {
            var link = item.querySelector(".nav-link");
            if (!link) return;

            link.addEventListener("click", function (e) {
                var isMobile = window.matchMedia("(max-width: 768px)").matches;
                if (!isMobile) return;

                e.preventDefault();
                var wasOpen = item.classList.contains("is-open");

                submenuItems.forEach(function (other) {
                    other.classList.remove("is-open");
                    var otherLink = other.querySelector(".nav-link");
                    if (otherLink) otherLink.setAttribute("aria-expanded", "false");
                });

                if (!wasOpen) {
                    item.classList.add("is-open");
                    link.setAttribute("aria-expanded", "true");
                }
            });
        });

        document.addEventListener("keydown", function (e) {
            if (e.key !== "Escape") return;
            submenuItems.forEach(function (item) {
                item.classList.remove("is-open");
                var l = item.querySelector(".nav-link");
                if (l) l.setAttribute("aria-expanded", "false");
            });
        });
    }

    /* ------------------------------------------------------------
       4. INIT
       ------------------------------------------------------------ */
    document.addEventListener("DOMContentLoaded", function () {
        initBackground();
        initMobileNav();
        initSubmenus();
    });
})();
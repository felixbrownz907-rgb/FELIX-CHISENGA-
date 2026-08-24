/* =========================================================
   FELIX CHISENGA — PROFESSIONAL PORTFOLIO
   MAIN JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       MOBILE / RESPONSIVE NAVIGATION
       ===================================================== */

    const navigation = document.querySelector(".main-navigation");

    if (navigation) {
        navigation.setAttribute("aria-label", "Main navigation");
    }


    /* =====================================================
       ACTIVE NAVIGATION LINK
       ===================================================== */

    const navLinks = document.querySelectorAll(
        '.main-navigation a[href^="#"]'
    );

    const sections = document.querySelectorAll("main section[id]");

    const updateActiveLink = () => {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 140;

            if (window.scrollY >= sectionTop) {
                currentSection = section.id;
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            const target =
                link.getAttribute("href");

            if (target === `#${currentSection}`) {
                link.classList.add("active");
            }

        });

    };

    window.addEventListener(
        "scroll",
        updateActiveLink
    );

    updateActiveLink();


    /* =====================================================
       SMOOTH NAVIGATION
       ===================================================== */

    navLinks.forEach(link => {

        link.addEventListener("click", event => {

            const targetId =
                link.getAttribute("href");

            const target =
                document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    /* =====================================================
       REVEAL ANIMATIONS
       ===================================================== */

    const revealElements =
        document.querySelectorAll(
            ".field-card, " +
            ".timeline-item, " +
            ".experience-card, " +
            ".skill-category, " +
            ".project-card, " +
            ".credential-card, " +
            ".evidence-card, " +
            ".gallery-item, " +
            ".career-card"
        );

    revealElements.forEach(element => {

        element.classList.add("reveal");

    });


    const revealObserver =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "reveal-visible"
                        );

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });


    /* =====================================================
       CURRENT YEAR
       ===================================================== */

    const yearElement =
        document.querySelector("[data-current-year]");

    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }


    /* =====================================================
       EXTERNAL LINKS
       ===================================================== */

    const externalLinks =
        document.querySelectorAll(
            'a[href^="http"]'
        );

    externalLinks.forEach(link => {

        link.setAttribute(
            "target",
            "_blank"
        );

        link.setAttribute(
            "rel",
            "noopener noreferrer"
        );

    });


    /* =====================================================
       IMAGE ERROR HANDLING
       ===================================================== */

    const images =
        document.querySelectorAll("img");

    images.forEach(image => {

        image.addEventListener(
            "error",
            () => {

                image.classList.add(
                    "image-error"
                );

                console.warn(
                    "Portfolio image could not be loaded:",
                    image.src
                );

            }
        );

    });


    /* =====================================================
       CONSOLE MESSAGE
       ===================================================== */

    console.log(
        "Felix Chisenga Professional Portfolio loaded successfully."
    );

});

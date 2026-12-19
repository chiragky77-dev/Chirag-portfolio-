const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}
document.getElementById('year').textContent = new Date().getFullYear();

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeText = document.getElementById("themeText");

function setTheme(theme) {
    const isDark = theme === "dark";

    document.body.classList.toggle("dark-mode", isDark);

    themeIcon.textContent = isDark ? "☀" : "☾";
    themeText.textContent = isDark ? "LIGHT MODE" : "DARK MODE";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );

    localStorage.setItem("portfolio-theme", theme);
}

const savedTheme = localStorage.getItem("portfolio-theme");

setTheme(savedTheme || "light");

themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark-mode");

    setTheme(isDark ? "light" : "dark");
});

// CERTIFICATE VIEWER

function openCertificate(image, title) {

    const modal = document.getElementById(
        "certificateModal"
    );

    const fullImage = document.getElementById(
        "certificateFullImage"
    );

    const certificateTitle = document.getElementById(
        "certificateTitle"
    );

    const download = document.getElementById(
        "certificateDownload"
    );

    fullImage.src = image;
    certificateTitle.textContent = title;
    download.href = image;
    download.download = title
        .replace(/\s+/g, "-")
        .toLowerCase() + ".jpg";

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";
}

function closeCertificate() {

    const modal = document.getElementById(
        "certificateModal"
    );

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
}

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeCertificate();
    }

});

/* PREMIUM SCROLL ANIMATIONS */

document.addEventListener("DOMContentLoaded", () => {

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".technical-intro, " +
        ".tech-row, " +
        ".certificates-intro, " +
        ".certificate-card, " +
        ".project-card, " +
        ".enquiry-heading, " +
        ".enquiry-form"
    );

    revealElements.forEach((element, index) => {

        element.classList.add("reveal");

        if (element.classList.contains("certificate-card")) {
            element.style.transitionDelay =
                `${(index % 2) * 120}ms`;
        }

    });

    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
        return;
    }

    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    revealElements.forEach(element => {
        observer.observe(element);
    });

});

/* PREMIUM MICRO INTERACTIONS */

document.addEventListener("DOMContentLoaded", () => {

    // CUSTOM CURSOR
    const cursor = document.getElementById("customCursor");

    if (cursor && window.matchMedia("(pointer: fine)").matches) {

        document.addEventListener("mousemove", event => {
            cursor.style.left = event.clientX + "px";
            cursor.style.top = event.clientY + "px";
        });

        document.querySelectorAll("a, button").forEach(item => {

            item.addEventListener("mouseenter", () => {
                cursor.classList.add("hover");
            });

            item.addEventListener("mouseleave", () => {
                cursor.classList.remove("hover");
            });

        });
    }

    // BACK TO TOP
    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", () => {
            backToTop.classList.toggle(
                "show",
                window.scrollY > 500
            );
        }, { passive: true });

        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

});

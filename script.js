
/* =========================
   PORTFOLIO JAVASCRIPT
========================= */

/* 1. TYPING ANIMATION */

const typingText = document.getElementById("typingText");

const roles = [
    "AI & Data Science Student",
    "Python Programmer",
    "Machine Learning Enthusiast",
    "Data Science Learner",
    "DSA Problem Solver",
    "Future AI/ML Developer"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
    if (!typingText) return;

    const currentRole = roles[roleIndex];

    if (!deleting) {
        typingText.textContent =
            currentRole.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1300);
            return;
        }
    } else {
        typingText.textContent =
            currentRole.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 45 : 90);
}

typeEffect();


/* 2. MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });
}

navItems.forEach(link => {
    link.addEventListener("click", () => {
        navLinks?.classList.remove("open");
        menuToggle?.setAttribute("aria-expanded", "false");

        if (menuToggle) {
            menuToggle.textContent = "☰";
        }
    });
});


/* 3. LIGHT AND DARK THEME */

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
}

if (themeToggle) {
    themeToggle.textContent =
        document.body.classList.contains("light-theme") ? "☾" : "☀";

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");

        const isLight =
            document.body.classList.contains("light-theme");

        themeToggle.textContent = isLight ? "☾" : "☀";

        localStorage.setItem(
            "portfolio-theme",
            isLight ? "light" : "dark"
        );
    });
}


/* 4. SCROLL REVEAL ANIMATION */

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

function observeRevealElements(root = document) {
    root.querySelectorAll(".reveal").forEach(element => {
        revealObserver.observe(element);
    });
}

observeRevealElements();


/* 5. ACTIVE NAVIGATION WHILE SCROLLING */

const sections = document.querySelectorAll("main section[id]");

function updateActiveNavigation() {
    let currentSection = "home";

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 160) {
            currentSection = section.id;
        }
    });

    navItems.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentSection}`
        );
    });
}

window.addEventListener("scroll", updateActiveNavigation);
updateActiveNavigation();


/* 6. BACK TO TOP BUTTON */

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    window.addEventListener("scroll", () => {
        backToTop.classList.toggle(
            "show",
            window.scrollY > 400
        );
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


/* 7. AUTOMATIC FOOTER YEAR */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* 8. CERTIFICATE DATA */

/*
   Add your actual certificate image and PDF files
   inside the certificates folder.

   Example:
   image: "certificates/python.jpg"
   pdf:   "certificates/python.pdf"
*/

const specializationCertificates = [
    {
        title: "Google Prompting Essentials Specialization",
        provider: "Google · Specialization",
        date: "December 2026",
        image: "certificates/google-prompting.jpg",
        pdf: "certificates/google-prompting.pdf"
    },
    {
        title: "Google AI Essentials Specialization",
        provider: "Google · Specialization",
        date: "December 2026",
        image: "certificates/google-ai-essentials.jpg",
        pdf: "certificates/google-ai-essentials.pdf"
    }
];


const courseCertificates = [

    // Add your course certificates here.
    // Example:

    /*
    {
        title: "Python for Data Science",
        provider: "Google",
        date: "December 2026",
        image: "certificates/python-course.jpg",
        pdf: "certificates/python-course.pdf"
    }
    */

];


const otherCertificates = [
    {
        title: "DSA Workshop",
        provider: "Workshop",
        date: "7 August 2026",
        image: "certificates/dsa.jpg",
        pdf: "certificates/dsa.pdf"
    },
    {
        title: "YUVA AI for All",
        provider: "AI Program",
        date: "12 July 2026",
        image: "certificates/yuva-ai.jpg",
        pdf: "certificates/yuva-ai.pdf"
    },
    {
        title: "Python Programming",
        provider: "NPTEL",
        date: "2025",
        image: "certificates/nptel-python.jpg",
        pdf: "certificates/nptel-python.pdf"
    }
];


/* 9. CREATE HTML ELEMENTS */

function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}


/* 10. DISPLAY CERTIFICATES */

function renderCertificates(containerId, certificates) {

    const container = document.getElementById(containerId);

    if (!container) return;

    container.innerHTML = "";

    // Show a message if there are no certificates.
    if (certificates.length === 0) {

        const emptyCard = createElement(
            "article",
            "certificate-card"
        );

        const info = createElement(
            "div",
            "certificate-info"
        );

        info.append(
            createElement(
                "h4",
                "",
                "More certificates coming soon"
            ),

            createElement(
                "p",
                "",
                "New certificates will be added here."
            )
        );

        emptyCard.appendChild(info);
        container.appendChild(emptyCard);

        return;
    }


    certificates.forEach(certificate => {

        const card = createElement(
            "article",
            "certificate-card reveal"
        );


        /* CERTIFICATE IMAGE PREVIEW */

        if (certificate.image) {

            const imageLink = createElement(
                "a",
                "certificate-image-link"
            );

            imageLink.href = certificate.image;
            imageLink.target = "_blank";
            imageLink.rel = "noopener noreferrer";

            imageLink.setAttribute(
                "aria-label",
                `View full image of ${certificate.title}`
            );

            const image = createElement(
                "img",
                "certificate-image"
            );

            image.src = certificate.image;
            image.alt = `${certificate.title} certificate`;
            image.loading = "lazy";


            // Show a placeholder if the image is missing.
            image.addEventListener("error", () => {

                const placeholder = createElement(
                    "div",
                    "certificate-image-placeholder",
                    "Certificate image not found. Add the image file to the certificates folder."
                );

                imageLink.replaceWith(placeholder);

            });

            imageLink.appendChild(image);
            card.appendChild(imageLink);

        } else {

            card.appendChild(
                createElement(
                    "div",
                    "certificate-image-placeholder",
                    "No certificate image added yet."
                )
            );

        }


        /* CERTIFICATE DETAILS */

        const info = createElement(
            "div",
            "certificate-info"
        );

        info.append(

            createElement(
                "span",
                "certificate-category",
                certificate.provider || "Certificate"
            ),

            createElement(
                "h4",
                "",
                certificate.title
            ),

            createElement(
                "p",
                "",
                `Completed: ${certificate.date || "Date not specified"}`
            )

        );


        /* CERTIFICATE IMAGE AND PDF LINKS */

        const actions = createElement(
            "div",
            "certificate-actions"
        );


        // View full image link
        if (certificate.image) {

            const imageButton = createElement(
                "a",
                "",
                "View Full Image ↗"
            );

            imageButton.href = certificate.image;
            imageButton.target = "_blank";
            imageButton.rel = "noopener noreferrer";

            actions.appendChild(imageButton);

        }


        // Open PDF link
        if (certificate.pdf) {

            const pdfButton = createElement(
                "a",
                "",
                "Open PDF ↗"
            );

            pdfButton.href = certificate.pdf;
            pdfButton.target = "_blank";
            pdfButton.rel = "noopener noreferrer";

            actions.appendChild(pdfButton);

        }


        if (actions.children.length > 0) {
            info.appendChild(actions);
        }

        card.appendChild(info);

        container.appendChild(card);

        // Enable scroll reveal for dynamically created cards.
        revealObserver.observe(card);

    });

}


/* 11. DISPLAY ALL CERTIFICATE CATEGORIES */

renderCertificates(
    "specializationCertificates",
    specializationCertificates
);

renderCertificates(
    "courseCertificates",
    courseCertificates
);

renderCertificates(
    "otherCertificates",
    otherCertificates
);

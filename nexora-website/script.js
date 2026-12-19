/* =========================================================
   NFORCEONE
   FINAL JAVASCRIPT
========================================================= */


/* =========================================================
   ELEMENTS
========================================================= */

const body = document.body;

const themeButton =
    document.getElementById("themeButton");

const menuButton =
    document.getElementById("menuButton");

const navLinks =
    document.getElementById("navLinks");

const navItems =
    document.querySelectorAll(".nav-links a");

const currentYear =
    document.getElementById("currentYear");

const infoModal =
    document.getElementById("infoModal");

const jobModal =
    document.getElementById("jobModal");

const modalTitle =
    document.getElementById("modalTitle");

const modalDescription =
    document.getElementById("modalDescription");

const modalIcon =
    document.getElementById("modalIcon");

const jobModalTitle =
    document.getElementById("jobModalTitle");


/* =========================================================
   CURRENT YEAR
========================================================= */

if (currentYear) {
    currentYear.textContent =
        new Date().getFullYear();
}


/* =========================================================
   THEME
========================================================= */

function updateThemeIcon() {

    if (!themeButton) {
        return;
    }

    const icon =
        themeButton.querySelector("i");

    if (!icon) {
        return;
    }

    if (body.classList.contains("dark-mode")) {

        icon.classList.remove("fa-moon");

        icon.classList.add("fa-sun");

        themeButton.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        icon.classList.remove("fa-sun");

        icon.classList.add("fa-moon");

        themeButton.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );
    }
}


function setTheme(theme) {

    if (theme === "dark") {
        body.classList.add("dark-mode");
    } else {
        body.classList.remove("dark-mode");
    }

    localStorage.setItem(
        "nforceone-theme",
        theme
    );

    updateThemeIcon();
}


const savedTheme =
    localStorage.getItem("nforceone-theme");

if (savedTheme === "dark") {
    setTheme("dark");
} else {
    setTheme("light");
}


if (themeButton) {

    themeButton.addEventListener(
        "click",
        () => {

            const isDark =
                body.classList.contains(
                    "dark-mode"
                );

            setTheme(
                isDark
                    ? "light"
                    : "dark"
            );
        }
    );
}


/* =========================================================
   MOBILE MENU
========================================================= */

if (menuButton && navLinks) {

    menuButton.addEventListener(
        "click",
        () => {

            const isActive =
                navLinks.classList.toggle(
                    "active"
                );

            menuButton.setAttribute(
                "aria-expanded",
                String(isActive)
            );

            const icon =
                menuButton.querySelector("i");

            if (icon) {

                if (isActive) {

                    icon.classList.remove(
                        "fa-bars"
                    );

                    icon.classList.add(
                        "fa-xmark"
                    );

                } else {

                    icon.classList.remove(
                        "fa-xmark"
                    );

                    icon.classList.add(
                        "fa-bars"
                    );
                }
            }
        }
    );
}


/* =========================================================
   CLOSE MOBILE MENU
========================================================= */

navItems.forEach((link) => {

    link.addEventListener(
        "click",
        () => {

            navLinks.classList.remove(
                "active"
            );

            menuButton?.setAttribute(
                "aria-expanded",
                "false"
            );

            const icon =
                menuButton?.querySelector("i");

            if (icon) {

                icon.classList.remove(
                    "fa-xmark"
                );

                icon.classList.add(
                    "fa-bars"
                );
            }
        }
    );
});


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target.classList.add(
                        "show"
                    );

                    observer.unobserve(
                        entry.target
                    );
                }
            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach((element) => {

    revealObserver.observe(element);

});


/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


function updateActiveNavigation() {

    const scrollPosition =
        window.scrollY + 140;

    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop;

        const sectionHeight =
            section.offsetHeight;

        const sectionId =
            section.getAttribute("id");

        if (
            scrollPosition >= sectionTop &&
            scrollPosition <
                sectionTop + sectionHeight
        ) {

            navItems.forEach((item) => {

                item.classList.remove(
                    "active"
                );

                const href =
                    item.getAttribute(
                        "href"
                    );

                if (
                    href ===
                    `#${sectionId}`
                ) {

                    item.classList.add(
                        "active"
                    );
                }
            });
        }
    });
}


window.addEventListener(
    "scroll",
    updateActiveNavigation,
    {
        passive: true
    }
);

updateActiveNavigation();


/* =========================================================
   GENERAL MODAL
========================================================= */

function openInfoModal(
    title,
    icon,
    description
) {

    if (!infoModal) {
        return;
    }

    if (modalTitle) {
        modalTitle.textContent =
            title;
    }

    if (modalDescription) {
        modalDescription.textContent =
            description;
    }

    if (modalIcon) {

        modalIcon.innerHTML =
            `<i class="fa-solid ${icon}"></i>`;
    }

    infoModal.classList.add(
        "active"
    );

    infoModal.setAttribute(
        "aria-hidden",
        "false"
    );

    body.classList.add(
        "modal-open"
    );
}


function openJobModal(job) {

    if (!jobModal) {
        return;
    }

    if (jobModalTitle) {

        jobModalTitle.textContent =
            job;
    }

    jobModal.classList.add(
        "active"
    );

    jobModal.setAttribute(
        "aria-hidden",
        "false"
    );

    body.classList.add(
        "modal-open"
    );
}


function closeModal(modal) {

    if (!modal) {
        return;
    }

    modal.classList.remove(
        "active"
    );

    modal.setAttribute(
        "aria-hidden",
        "true"
    );

    body.classList.remove(
        "modal-open"
    );
}


/* =========================================================
   SERVICE / ABOUT BUTTONS
========================================================= */

const infoButtons =
    document.querySelectorAll(
        ".learn-more, .tech-explore"
    );


infoButtons.forEach((button) => {

    button.addEventListener(
        "click",
        () => {

            const title =
                button.dataset.title ||
                "NForceOne";

            const icon =
                button.dataset.icon ||
                "fa-circle-info";

            const description =
                button.dataset.description ||
                "NForceOne technology and engineering solutions.";

            openInfoModal(
                title,
                icon,
                description
            );
        }
    );
});


/* =========================================================
   JOB BUTTONS
========================================================= */

const jobButtons =
    document.querySelectorAll(
        ".job-button"
    );


jobButtons.forEach((button) => {

    button.addEventListener(
        "click",
        () => {

            const job =
                button.dataset.job ||
                "Career Opportunity";

            openJobModal(job);
        }
    );
});


/* =========================================================
   CLOSE MODALS
========================================================= */

const closeButtons =
    document.querySelectorAll(
        "[data-close-modal]"
    );


closeButtons.forEach((button) => {

    button.addEventListener(
        "click",
        () => {

            closeModal(infoModal);

            closeModal(jobModal);
        }
    );
});


/* =========================================================
   CLOSE MODAL ON BACKDROP
========================================================= */

[infoModal, jobModal].forEach(
    (modal) => {

        if (!modal) {
            return;
        }

        modal.addEventListener(
            "click",
            (event) => {

                if (
                    event.target === modal
                ) {

                    closeModal(modal);
                }
            }
        );
    }
);


/* =========================================================
   ESCAPE KEY
========================================================= */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape"
        ) {

            closeModal(infoModal);

            closeModal(jobModal);

            navLinks?.classList.remove(
                "active"
            );

            menuButton?.setAttribute(
                "aria-expanded",
                "false"
            );
        }
    }
);


/* =========================================================
   PREVENT BODY SCROLL WHILE MODAL IS OPEN
========================================================= */

const modalStyle =
    document.createElement("style");

modalStyle.textContent = `
    body.modal-open {
        overflow: hidden;
    }
`;

document.head.appendChild(
    modalStyle
);


/* =========================================================
   SMOOTH INTERNAL LINKS
========================================================= */

document
    .querySelectorAll('a[href^="#"]')
    .forEach((link) => {

        link.addEventListener(
            "click",
            (event) => {

                const targetId =
                    link.getAttribute(
                        "href"
                    );

                if (
                    !targetId ||
                    targetId === "#"
                ) {
                    return;
                }

                const target =
                    document.querySelector(
                        targetId
                    );

                if (!target) {
                    return;
                }

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        );
    });


/* =========================================================
   PAGE LOAD
========================================================= */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "page-loaded"
        );

        updateActiveNavigation();
        updateThemeIcon();
    }
);
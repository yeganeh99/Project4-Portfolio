


/* ========================================
   1. HOME INTRO
======================================== */

const introScreen = document.querySelector("#introScreen");
const greeting = document.querySelector("#greeting");

const greetings = [
    "Hello",
    "Bonjour",
    "Hola",
    "Ciao",
    "مرحبا",
    "Hello"
];

async function playIntro() {

    if (!introScreen || !greeting) return;

    for (const word of greetings) {

        greeting.textContent = word;

        await new Promise(resolve => {
            setTimeout(resolve, 600);
        });

    }

    introScreen.style.transition = "transform 1s ease";
    introScreen.style.transform = "translateY(-100%)";

    setTimeout(() => {
        introScreen.style.display = "none";
    }, 1000);

}

if (introScreen) {
    playIntro();
}


/* ========================================
   2. PROJECTS AND CONTACT PAGE TRANSITION
======================================== */

const projectsPage = document.querySelector(".projects-gallery");
const contactPage = document.querySelector(".contact-section");

let pageTitle = "";

if (projectsPage) {
    pageTitle = "Projects";
}

if (contactPage) {
    pageTitle = "Contact";
}


function playPageTransition() {

    if (!pageTitle) return;

    const transitionScreen = document.createElement("div");
    transitionScreen.className = "page-transition";

    const title = document.createElement("h1");
    title.textContent = pageTitle;

    transitionScreen.appendChild(title);
    document.body.appendChild(transitionScreen);

    document.body.style.overflow = "hidden";

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
        transitionScreen.remove();
        document.body.style.overflow = "";
        return;
    }

    title.animate(
        [
            {
                opacity: 0,
                transform: "scale(1.15)"
            },
            {
                opacity: 1,
                transform: "scale(1)"
            },
            {
                opacity: 1,
                transform: "scale(0.65)"
            }
        ],
        {
            duration: 1400,
            easing: "ease-in-out",
            fill: "forwards"
        }
    );

    setTimeout(() => {

        transitionScreen.animate(
            [
                { transform: "translateY(0)" },
                { transform: "translateY(-100%)" }
            ],
            {
                duration: 1000,
                easing: "cubic-bezier(0.76, 0, 0.24, 1)",
                fill: "forwards"
            }
        ).onfinish = () => {

            transitionScreen.remove();
            document.body.style.overflow = "";

        };

    }, 1100);

}

playPageTransition();


/* ========================================
   3. SCROLL REVEAL
======================================== */

const revealElements = document.querySelectorAll(
    ".about-content > *, " +
    ".about-image, " +
    ".expertise-header > *, " +
    ".skill-item, " +
    ".career-header > *, " +
    ".career-item"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("revealed");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});


revealElements.forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});


/* ========================================
   4. PROJECT FILTERS
======================================== */

const filterButtons = document.querySelectorAll(".filter-btn");

const projectCards = document.querySelectorAll(".project-card");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedFilter = button.dataset.filter;


        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");


        projectCards.forEach(card => {

            const category = card.dataset.category;

            if (
                selectedFilter === "all" ||
                category === selectedFilter
            ) {

                card.style.display = "";

            } else {

                card.style.display = "none";

            }

        });

    });

});


/* ========================================
   5. PROJECT CARD PHONE SCREENS
   Scale each 390px-wide screen to fit its phone frame
======================================== */

const coverPhones = document.querySelectorAll(".project-cover .cs-phone");

if (coverPhones.length && "ResizeObserver" in window) {

    const phoneObserver = new ResizeObserver(entries => {

        entries.forEach(entry => {

            const scale = entry.contentRect.width / 390;

            entry.target.style.setProperty("--screen-scale", scale);

        });

    });

    coverPhones.forEach(phone => phoneObserver.observe(phone));

}

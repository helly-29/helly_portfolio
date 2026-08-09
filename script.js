// =========================================
// HELLY PORTFOLIO
// PART 2 — NAVIGATION
// =========================================

const menuBtn = document.getElementById("menu-btn");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");


// =========================================
// MOBILE MENU
// =========================================

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});


// =========================================
// CLOSE MOBILE MENU
// AFTER CLICKING A LINK
// =========================================

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});


// =========================================
// ACTIVE NAVIGATION LINK
// =========================================

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


console.log("Helly's Portfolio — Part 2 Loaded!");

/* =========================================
   PART 14 — NAVIGATION & FOOTER
   ========================================= */


/* =========================================
   CURRENT YEAR
   ========================================= */

const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* =========================================
   BACK TO TOP BUTTON
   ========================================= */

const backToTop = document.getElementById("backToTop");


window.addEventListener("scroll", () => {

    if (!backToTop) {
        return;
    }


    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


/* =========================================
   SMOOTH SCROLL
   ========================================= */

document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (
            !targetId ||
            targetId === "#" ||
            targetId.length <= 1
        ) {
            return;
        }


        const target = document.querySelector(targetId);


        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* =========================================
   ACTIVE NAVIGATION LINK
   ========================================= */

const sections = document.querySelectorAll("section[id]");

const navigationLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
);


function updateActiveNavigation() {

    let currentSection = "";


    sections.forEach((section) => {

        const sectionTop = section.offsetTop;

        const sectionHeight = section.offsetHeight;


        if (
            window.scrollY >=
            sectionTop - window.innerHeight * 0.35
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    navigationLinks.forEach((link) => {

        link.classList.remove("active");

        const linkTarget = link.getAttribute("href");


        if (
            linkTarget === `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation
);


updateActiveNavigation();
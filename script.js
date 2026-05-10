// NAVBAR SCROLL EFFECT

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    navbar.classList.toggle("scrolled", window.scrollY > 50);

});


// HAMBURGER MENU

const hamburger = document.querySelector(".hamburger");

const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


// SCROLL REVEAL ANIMATION

window.addEventListener("scroll", reveal);

function reveal() {

    const reveals = document.querySelectorAll(".reveal");

    for (let i = 0; i < reveals.length; i++) {

        const windowHeight = window.innerHeight;

        const revealTop = reveals[i].getBoundingClientRect().top;

        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {

            reveals[i].classList.add("active");

        }

    }
}

reveal();
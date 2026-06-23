let mybutton = document.getElementById("backtop");

window.onscroll = function() { scrollFunction() };

function scrollFunction() {
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
}

function topFunction() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}

let menuBtn = document.getElementById("menu-toggle");
let mobileMenu = document.getElementById("mobile-menu");

menuBtn.addEventListener("click", function() {
    mobileMenu.classList.toggle("active");

    // Toggle icon
    if (mobileMenu.classList.contains("active")) {
        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
});

let circles = document.querySelectorAll(".circle");

let duration = 2000; // animation time (2 seconds)
let frameRate = 60;
let totalFrames = duration / (1000 / frameRate);

circles.forEach(circle => {

    let target = parseInt(circle.dataset.value);
    let number = circle.querySelector(".number");

    let frame = 0;

    let counter = setInterval(() => {

        frame++;

        let progress = frame / totalFrames;

        if (progress > 1) progress = 1;

        let currentValue = Math.round(target * progress);
        let degrees = currentValue * 3.6;

        circle.style.background =
            `conic-gradient(#444 ${degrees}deg,#e5e5e5 ${degrees}deg)`;

        number.textContent = currentValue + "%";

        if (progress === 1) {
            clearInterval(counter);
        }

    }, 1000 / frameRate);

});

window.addEventListener("scroll", function() {
    const header = document.querySelector(".header");

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

window.addEventListener("scroll", function() {
    const header = document.querySelector(".port-header");

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

window.addEventListener("scroll", function() {
    const header = document.querySelector(".contact-header");

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});
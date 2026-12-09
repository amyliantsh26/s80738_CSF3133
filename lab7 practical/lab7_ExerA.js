let slideIndex = 0;

function showSlides() {
    let slides = document.getElementsByClassName("slide");

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;

    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";

    setTimeout(showSlides, 3000);
}

showSlides();

let progress = 0;

const bar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const message = document.getElementById("message");

joinBtn.addEventListener("click", function () {

    if (progress < 100) {
        progress += 10;

        bar.style.width = progress + "%";
        percentage.textContent = progress + "%";
    }

    // Check if registration is full
    if (progress === 100) {
        message.textContent = "Registration full!";
        joinBtn.disabled = true;
    }
});

resetBtn.addEventListener("click", function () {

    progress = 0;

    bar.style.width = "0%";
    percentage.textContent = "0%";

    message.textContent = "";
    joinBtn.disabled = false;
});


const coll = document.querySelectorAll(".collapsible");

coll.forEach(function (btn) {

    btn.addEventListener("click", function () {      
        const panel = this.nextElementSibling;
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }

    });

});

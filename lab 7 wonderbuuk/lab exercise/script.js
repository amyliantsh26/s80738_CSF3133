document.addEventListener("DOMContentLoaded", function () {
    // QUESTION 4: Automatic Slideshow
    let slideIndex = 0;
    showSlides();

    function showSlides() {
        let slides = document.getElementsByClassName("mySlides");
        let dots = document.getElementsByClassName("dot");

        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }

        slideIndex++;
        if (slideIndex > slides.length) {
            slideIndex = 1;
        }

        for (let i = 0; i < dots.length; i++) {
            dots[i].classList.remove("active-dot");
        }

        slides[slideIndex - 1].style.display = "block";
        dots[slideIndex - 1].classList.add("active-dot");

        setTimeout(showSlides, 3000);
    }

    // QUESTION 6: Progress Bar
    const progressBar = document.getElementById("progress-bar");
    const progressText = document.getElementById("progress-text");
    const increaseButton = document.getElementById("increase-progress");
    const resetButton = document.getElementById("reset-progress");

    let progress = 0;

    increaseButton.addEventListener("click", function () {
        if (progress < 100) {
            progress += 10;
            progressBar.style.width = progress + "%";
            progressText.textContent = progress + "%";
        } else {
            alert("Progress is complete!");
        }
    });

    resetButton.addEventListener("click", function () {
        progress = 0;
        progressBar.style.width = "0%";
        progressText.textContent = "0%";
    });

    // QUESTION 7: Collapsible Section
    const collapsibles = document.querySelectorAll(".collapsible");

    collapsibles.forEach(function (btn) {
        btn.addEventListener("click", function () {
            this.classList.toggle("active");
            const content = this.nextElementSibling;

            if (content.style.display === "block") {
                content.style.display = "none";
            } else {
                content.style.display = "block";
            }
        });
    });
});
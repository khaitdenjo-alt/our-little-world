
const button = document.getElementById("openButton");
const gift = document.getElementById("gift");
const letter = document.getElementById("letter");
const letterButton = document.getElementById("letterButton");
const music = document.getElementById("bgMusic");

music.volume = 0.35;

// Buka hadiah bunga
button.addEventListener("click", function() {
    gift.classList.remove("hidden");

    music.play().catch(error => {
        console.log("Music playback error:", error);
    });

    button.textContent = "Gift Opened ♡";

    gift.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// Buka surat
letterButton.addEventListener("click", function() {
    letter.classList.remove("hidden");

    letter.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});
const printButton = document.getElementById("printButton");
const boothMachine = document.querySelector(".booth-machine");
const countdown = document.getElementById("cameraCountdown");
const flash = document.getElementById("cameraFlash");
const photoCaption = document.getElementById("photoCaption");

printButton.addEventListener("click", function() {
    if (boothMachine.classList.contains("printing")) return;

    printButton.disabled = true;
    printButton.textContent = "Get ready...";

    let number = 3;

    countdown.classList.add("show");
    countdown.textContent = number;

    const timer = setInterval(function() {
        number--;

        if (number > 0) {
            countdown.textContent = number;
        } else {
            clearInterval(timer);

            countdown.textContent = "♡";

            flash.classList.remove("flash");
            void flash.offsetWidth;
            flash.classList.add("flash");

            setTimeout(function() {
                countdown.classList.remove("show");
                boothMachine.classList.add("printing");

                printButton.textContent = "Printing our memories...";
            }, 450);

            setTimeout(function() {
                printButton.textContent = "Memories printed ♡";
                photoCaption.classList.add("show");
            }, 5450);
        }
    }, 1000);
});
const replayButton = document.getElementById("replayButton");

replayButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");

// Move anywhere on the entire browser screen
function moveYesButton() {

    const maxX = window.innerWidth - yesBtn.offsetWidth;
    const maxY = window.innerHeight - yesBtn.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    yesBtn.style.left = randomX + "px";
    yesBtn.style.top = randomY + "px";
}

// Mouse interaction
yesBtn.addEventListener("mouseenter", moveYesButton);

// Click interaction
yesBtn.addEventListener("click", moveYesButton);

// Mobile interaction
yesBtn.addEventListener("touchstart", (event) => {
    event.preventDefault();
    moveYesButton();
});

// NO button remains stationary
noBtn.addEventListener("click", () => {
    message.textContent = "Oh no! Are you sure? 🥺";
});


// Move when mouse approaches
yesBtn.addEventListener("mouseenter", moveYesButton);

// Move when clicked
yesBtn.addEventListener("click", (event) => {
    event.preventDefault();
    moveYesButton();
});

// NO button stays in place
noBtn.addEventListener("click", () => {
    message.textContent = "Oh no! Are you sure? 🥺";
});

// Mobile support
yesBtn.addEventListener("touchstart", (event) => {
    event.preventDefault();
    moveYesButton();
});


// Move when someone approaches the YES button
yesBtn.addEventListener("mouseenter", moveYesButton);

// Move when someone tries to click it
yesBtn.addEventListener("click", (event) => {
    event.preventDefault();
    moveYesButton();
});

// Make the NO button stay in place
noBtn.addEventListener("click", () => {
    message.textContent = "Sure ka? sakit mo naman huhu 🥺";
});

// Support touchscreen devices
yesBtn.addEventListener("touchstart", (event) => {
    event.preventDefault();
    moveYesButton();
});


// CONTINUOUS HEART RAIN

function createHeart() {
    const heart = document.createElement("div");

    heart.className = "heart-rain";

    const heartTypes = ["💗", "💕", "💖", "💘", "♥"];

    heart.textContent =
        heartTypes[Math.floor(Math.random() * heartTypes.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 4 + 5 + "s";

    document.body.appendChild(heart);

    // Remove after reaching the bottom
    setTimeout(() => {
        heart.remove();
    }, 10000);
}

// Generate hearts continuously
setInterval(createHeart, 250);

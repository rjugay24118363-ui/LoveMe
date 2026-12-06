
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const buttonArea = document.getElementById("buttonArea");
const message = document.getElementById("message");

// Move YES button to a random position
function moveYesButton() {

    const areaWidth = buttonArea.clientWidth;
    const areaHeight = buttonArea.clientHeight;

    const buttonWidth = yesBtn.offsetWidth;
    const buttonHeight = yesBtn.offsetHeight;

    const maxX = areaWidth - buttonWidth;
    const maxY = areaHeight - buttonHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    yesBtn.style.left = randomX + "px";
    yesBtn.style.top = randomY + "px";
}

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

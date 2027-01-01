
document.addEventListener("DOMContentLoaded", () => {

    const introScreen = document.getElementById("introScreen");
    const welcomeScreen = document.getElementById("welcomeScreen");

    const startBtn = document.getElementById("startBtn");
    const continueBtn = document.getElementById("continueBtn");

    startBtn.addEventListener("click", () => {

        introScreen.classList.add("hidden");
        welcomeScreen.classList.remove("hidden");

    });

    continueBtn.addEventListener("click", () => {

        alert("JSE Login Screen - Coming Next!");

    });

});

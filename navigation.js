
const screens = document.querySelectorAll(".screen");

let currentScreen = 0;

function showScreen(index) {

    if (index < 0 || index >= screens.length) {
        return;
    }

    screens[currentScreen].classList.remove("active");

    currentScreen = index;

    screens[currentScreen].classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

document.querySelectorAll(".next-button").forEach(button => {
    button.addEventListener("click", () => {
        showScreen(currentScreen + 1);
    });
});

document.querySelectorAll(".back-button").forEach(button => {
    button.addEventListener("click", () => {
        showScreen(currentScreen - 1);
    });
});

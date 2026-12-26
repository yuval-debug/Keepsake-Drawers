const glass = document.querySelector(".magnifying-glass");
const candies = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");
const desk = document.querySelector(".desk");

let x = 0;
let y = 0;
let isDragging = false;

function clampAndRender() {
    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;

    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    stage.className = "stage";

    for (const candy of candies) {
        const nearObject =
            Math.abs(x - candy.offsetLeft) <= 20 &&
            Math.abs(y - candy.offsetTop) <= 20;

        if (nearObject) {
            candy.classList.add("big");
            stage.classList.add("open-" + candy.id);
        } else {
            candy.classList.remove("big");
        }
    }
}

window.addEventListener("keydown", function (event) {
    if (!event.key.includes("Arrow")) return;

    event.preventDefault();

    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    clampAndRender();
});

glass.addEventListener("mousedown", function (event) {
    event.preventDefault();
    isDragging = true;
});

window.addEventListener("mousemove", function (event) {
    if (!isDragging) return;

    const rect = desk.getBoundingClientRect();
    const rawX = event.clientX - rect.left - 40;
    const rawY = event.clientY - rect.top - 40;

    x = Math.round(rawX / 10) * 10;
    y = Math.round(rawY / 10) * 10;

    clampAndRender();
});

window.addEventListener("mouseup", function () {
    if (!isDragging) return;
    isDragging = false;
    clampAndRender();

});
clampAndRender();
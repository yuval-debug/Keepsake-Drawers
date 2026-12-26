const glass = document.querySelector(".magnifying-glass");
const candies = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");
const desk = document.querySelector(".desk");
const niceList = document.getElementById("nice-list");
const naughtyList = document.getElementById("naughty-list");
const yesBtn = document.getElementById("approve-yes");
const noBtn = document.getElementById("approve-no");

let x = 0;
let y = 0;
let activeId = "";
let isDragging = false;
let dragOffsetX = 0;
let dragOffsetY = 0;

if (glass) {
    glass.style.cursor = "grab";
    glass.style.touchAction = "none";
}

function addReviewerEntry(approved) {
    const targetList = approved ? niceList : naughtyList;
    if (!targetList) return;

    const enteredName = window.prompt(
        approved
            ? "Nice list unlocked! What is your name, reviewer?"
            : "Naughty list! What is your name, reviewer?"
    );

    const reviewerName = enteredName && enteredName.trim() ? enteredName.trim() : "Reviewer";
    const item = document.createElement("li");
    item.textContent = approved
        ? `${reviewerName} (approved mission)`
        : `${reviewerName} (denied mission)`;
    item.classList.add("santa-pop");

    targetList.appendChild(item);
}

if (yesBtn) {
    yesBtn.addEventListener("click", function () {
        addReviewerEntry(true);
    });
}

if (noBtn) {
    noBtn.addEventListener("click", function () {
        addReviewerEntry(false);
    });
}

function render() {
    if (!glass || !stage) return;

    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;

    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    const glassLeft = glass.offsetLeft;
    const glassRight = glassLeft + glass.offsetWidth;
    const glassTop = glass.offsetTop;
    const glassBottom = glassTop + glass.offsetHeight;

    let matchedId = "";

    for (const candy of candies) {
        const objLeft = candy.offsetLeft;
        const objRight = objLeft + candy.offsetWidth;
        const objTop = candy.offsetTop;
        const objBottom = objTop + candy.offsetHeight;

        const overlaps =
            glassRight >= objLeft &&
            glassLeft <= objRight &&
            glassBottom >= objTop &&
            glassTop <= objBottom;

        if (overlaps && !matchedId) {
            candy.classList.add("big");
            matchedId = candy.id;
        } else {
            candy.classList.remove("big");
        }
    }

    if (matchedId !== activeId) {
        activeId = matchedId;
        stage.className = "stage";
        if (activeId) {
            stage.classList.add("open-" + activeId);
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

    render();
});

if (glass && desk) {
    glass.addEventListener("pointerdown", function (event) {
        event.preventDefault();
        isDragging = true;
        glass.style.cursor = "grabbing";
        glass.setPointerCapture(event.pointerId);

        const glassRect = glass.getBoundingClientRect();
        dragOffsetX = event.clientX - glassRect.left;
        dragOffsetY = event.clientY - glassRect.top;
    });

    glass.addEventListener("pointermove", function (event) {
        if (!isDragging) return;

        const deskRect = desk.getBoundingClientRect();
        const nextLeft = event.clientX - deskRect.left - dragOffsetX;
        const nextTop = event.clientY - deskRect.top - dragOffsetY;

        x = nextLeft + 10;
        y = nextTop + 10;

        render();
    });

    function endDrag(event) {
        if (!isDragging) return;
        isDragging = false;
        glass.style.cursor = "grab";
        if (event && glass.hasPointerCapture(event.pointerId)) {
            glass.releasePointerCapture(event.pointerId);
        }
        render();
    }

    glass.addEventListener("pointerup", endDrag);
    glass.addEventListener("pointercancel", endDrag);
}

render();
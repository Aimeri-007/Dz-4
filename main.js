// Задание 1

const countDisplay = document.getElementById("count-display");
const btnPlus = document.getElementById("btn-plus");
const btnMinus = document.getElementById("btn-minus");

let count = 0;

btnPlus.addEventListener("click", () => {
    count = count + 1;
    countDisplay.innerText = count;
    countDisplay.style.color = "green";
});

btnMinus.addEventListener("click", () => {
    if (count === 0) {
        return;
    }
    count = count - 1;
    countDisplay.innerText = count;
    countDisplay.style.color = "red";
});


// Задание 2

const blockElement = document.querySelector(".block");

blockElement.style.width = "500px";
blockElement.style.height = "500px";
blockElement.style.border = "2px solid black";
const coords = document.getElementById("coords");

blockElement.addEventListener("mousemove", (event) => {
    const rect = blockElement.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    coords.innerText = "x: " + x + "  y: " + y;
});

// Задание 3

const inputElement = document.querySelector("#user-input");
const buttonElement = document.querySelector(".submit-btn");

inputElement.addEventListener("input", () => {
    const typedValue = inputElement.value;
    document.body.style.backgroundColor = typedValue;
});
// SELECT THE SAY HELLO BUTTON
const hireButton = document.getElementById("hireBtn");

// BUTTON CLICK EVENT
const hireButton = document.getElementById("hireBtn");

hireButton.addEventListener("click", function () {
    alert("Hello! Thanks for visiting my portfolio.");
});

const currentYear = new Date().getFullYear();
document.getElementById("year").textContent = currentYear;
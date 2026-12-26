// Select the Say Hello button
const hireButton = document.getElementById("hireBtn");

// Show alert when button is clicked
hireButton.addEventListener("click", function () {
    alert("Hello! Thanks for visiting my portfolio.");
});

// Update footer year
const currentYear = new Date().getFullYear();
document.getElementById("year").textContent = currentYear;
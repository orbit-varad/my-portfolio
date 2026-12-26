// SELECT THE SAY HELLO BUTTON
const hireButton = document.getElementById("hireBtn");

// BUTTON CLICK EVENT
hireButton.addEventListener("click", function () {

    const contactSection = document.getElementById("contact");

    contactSection.scrollIntoView({
        behavior: "smooth"
    });

});


// DYNAMIC FOOTER YEAR
const currentYear = new Date().getFullYear();

document.getElementById("year").textContent = currentYear;
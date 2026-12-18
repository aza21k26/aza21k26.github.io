// Question 14
let menuButton = document.querySelector("#menu-button");
let nycMenu = document.querySelector("#nyc-menu");

menuButton.addEventListener("click", function() {
    if (nycMenu.style.display === "block") {
        nycMenu.style.display = "none";
        menuButton.setAttribute("aria-expanded", "false");
    } else {
        nycMenu.style.display = "block";
        menuButton.setAttribute("aria-expanded", "true");
    }
});

// Question 18
document.querySelector("#submit-event").addEventListener("click", function() {
    let reservation = document.querySelector("#reservation").value;
    let firstName = document.querySelector("#first-name").value.trim();
    let lastName = document.querySelector("#last-name").value.trim();
    let eventDate = document.querySelector("#event-date").value;
    let namePattern = /^[A-Za-z]+$/;

    if (reservation === "Yes" && namePattern.test(firstName) &&
        namePattern.test(lastName) && eventDate === "2026-12-18") {
        alert("Reservation for Pizza Night on Dec 18 at 7:00 PM at Pier 88 is received.");
    } else {
        alert("Invalid Reservation.");
    }
});

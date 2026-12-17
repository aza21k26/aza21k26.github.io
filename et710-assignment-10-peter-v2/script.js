console.log("Assignment 10 Version 2 is ready.");

function addToCart(sizeId, quantityId, price) {
    let size = document.querySelector(sizeId).value;
    let quantity = Number(document.querySelector(quantityId).value);

    if (size === "") {
        alert("Please select a shoe size.");
    } else if (Number.isInteger(quantity) && quantity >= 1 && quantity <= 10) {

        while (true) {
            let confirmation = prompt("Please confirm the quantity of the orders you would like to add to the shopping cart.");

            if (confirmation === null) {
                return;
            }

            let confirmedQuantity = Number(confirmation);

            if (confirmedQuantity === quantity) {
                break;
            } else if (!Number.isInteger(confirmedQuantity) || confirmedQuantity < 1 || confirmedQuantity > 10) {
                alert("Invalid input - please enter a number between 1 and 10.");
            } else {
                alert("Quantities do not match. Please try again.");
            }
        }

        let total = quantity * price;

        if (quantity === 1) {
            alert(`1 order has been received! The total price is $${total.toFixed(2)}.`);
        } else {
            alert(`${quantity} orders have been received! The total price is $${total.toFixed(2)}.`);
        }
    } else {
        alert("Invalid input - please enter a number between 1 and 10.");
    }
}

document.querySelector("#cart4").addEventListener("click", function() {
    addToCart("#size4", "#quantity4", 230);
});

document.querySelector("#cart11").addEventListener("click", function() {
    addToCart("#size11", "#quantity11", 235);
});

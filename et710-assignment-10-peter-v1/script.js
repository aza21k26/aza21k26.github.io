console.log("Assignment 10 is ready.");

function addToCart(sizeId, quantityId, price) {
    let size = document.querySelector(sizeId).value;
    let quantity = Number(document.querySelector(quantityId).value);

    if (size === "") {
        alert("Please select a shoe size.");
    } else if (Number.isInteger(quantity) && quantity >= 1 && quantity <= 10) {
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

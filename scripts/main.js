// storing the updatable data
let totalElem = document.getElementById("total-price");
console.log(totalElem);


let quantityElem = document.getElementsByClassName("quantity");
console.log(quantityElem);


// storing the product elements
let basketElem = document.getElementById("basketElem");
console.log(basketElem);

let socksElem = document.getElementById("socksElem");
console.log(socksElem);

let bagElem = document.getElementById("bagElem");
console.log(bagElem);

// storing the buttons
let addItemBtn = document.getElementsByClassName("fas fa-plus-circle");
console.log(addItemBtn);

let removeItemBtn = document.getElementsByClassName("fas fa-minus-circle");
console.log(removeItemBtn);

let deleteItemBtn = document.getElementsByClassName("fas fa-trash-alt");
console.log(deleteItemBtn);

let likeItemBtn = document.getElementsByClassName("fas fa-heart");
console.log(likeItemBtn);



// now with the functions

function updateQuantity (event, change) {
    const product = event.target.closest('.card-body');
    const quantityElem = product.querySelector('.quantity');
    const priceElem = product.querySelector('.unit-price')
    const unitPrice = parseInt(priceElem.textContent);
    let quantity = Math.max(0, parseInt(quantityElem.innerHTML) + change)
    quantityElem.innerHTML = quantity;
    updateTotal()
}

function updateTotal() {
    let total = 0;
    const products = document.querySelectorAll('.card-body');
    products.forEach(product => {
        const quantityElem = product.querySelector('.quantity')
        const priceElem = product.querySelector('.unit-price');
        if (quantityElem && priceElem) {
            const quantity = parseInt(quantityElem.innerHTML)
            const price = parseInt(priceElem.textContent)
            total += quantity * price
        }
});
document.getElementById("total-price").innerHTML = total;
}

function DeleteItem(event) {
    // code to delete item
    const product = event.target.closest('.card-body');
    product.remove();
    updateTotal();
}

function LikeItem(event) {
    // code to like item
    const product = event.target.closest('.card-body');
    const likeIcon = product.querySelector('.fas fa-heart');
    event.target.classList.toggle('liked');
}

// for all add buttons



// add event listeners to the buttons
Array.from(document.getElementsByClassName("fas fa-plus-circle")).forEach(btn => {
    btn.addEventListener("click", (e) => {
        updateQuantity(e, 1);
    });
});
Array.from(document.getElementsByClassName("fas fa-minus-circle")).forEach(btn => {
    btn.addEventListener("click", (e) => {
        updateQuantity(e, -1);
    });
});
Array.from(document.getElementsByClassName("fas fa-trash-alt")).forEach(btn => {
    btn.addEventListener("click", (e) => {
    DeleteItem(e);
    });
});
Array.from(document.getElementsByClassName("fas fa-heart")).forEach(btn => {
    btn.addEventListener("click", (e) => {
        LikeItem(e);
    });
});
// Add an item to the shopping cart
function addToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " has been added to your cart!");
}
// Display items in the shopping cart
function displayCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartItems = document.getElementById("cart-items");
    let total = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cart.forEach(function(item, index) {

        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <p>${item.name}</p>
                <p>$${item.price}</p>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;

    });

    document.getElementById("total").innerHTML = "Total: $" + total;
}

// Remove an item
function removeItem(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}

// Clear the entire cart
function clearCart() {

    localStorage.removeItem("cart");

    displayCart();
}

// Display cart when the cart page opens
if (document.body.classList.contains("cart-page")) {
    displayCart();
}
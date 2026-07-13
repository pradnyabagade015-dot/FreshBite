/// ===============================
// FreshBite - script.js
// ===============================

// Get Cart from Local Storage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save Cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// ===============================
// Add To Cart
// ===============================
function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    saveCart();

    alert(name + " added to cart!");

    // Optional: Go directly to cart
    // window.location.href = "cart.html";
}

// ===============================
// Load Cart
// ===============================
function loadCart() {

    const cartItems = document.getElementById("cart-items");
    const total = document.getElementById("total");

    if (!cartItems || !total) return;

    cartItems.innerHTML = "";

    let grandTotal = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = "<h3>Your Cart is Empty.</h3>";
        total.innerHTML = "Total : ₹0";
        return;
    }

    cart.forEach((item, index) => {

        grandTotal += item.price;

        cartItems.innerHTML += `
        <div class="food-card">

            <h3>${item.name}</h3>

            <h4>₹${item.price}</h4>

            <button onclick="removeItem(${index})">
                Remove
            </button>

        </div>
        `;

    });

    total.innerHTML = "Total : ₹" + grandTotal;

}

// ===============================
// Remove Item
// ===============================
function removeItem(index) {

    cart.splice(index, 1);

    saveCart();

    loadCart();

}

// ===============================
// Clear Cart
// ===============================
function clearCart() {

    cart = [];

    localStorage.removeItem("cart");

    loadCart();

}

// ===============================
// Login
// ===============================
function loginUser() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email === "" || password === "") {

        alert("Please enter Email and Password.");
        return;

    }

    alert("Login Successful!");

    window.location.href = "../index.html";

}

// ===============================
// Register
// ===============================
function registerUser() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (name === "" || email === "" || password === "" || confirmPassword === "") {
        alert("Please fill all fields.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    alert("Registration Successful!");

    window.location.href = "login.html";
}
    

// ===============================
// Place Order
// ===============================
function placeOrder() {

    if (cart.length === 0) {

        alert("Your cart is empty!");
        return;

    }

    alert("🎉 Order Placed Successfully!");

    clearCart();

    window.location.href = "../index.html";

}

// ===============================
// Auto Load Cart
// ===============================
window.onload = function () {

    loadCart();

};

// Global Variables
const canteenName = "RGUKT Campus Canteen";
const gstRate = 5;

let cartItems = 0;
let cart = [];

// Explore Variables and Scope
function exploreVariables() {
    var foodItem = "Biryani";
    let quantity = 2;
    const price = 150;

    console.log("Canteen Name:", canteenName);
    console.log("Food Item:", foodItem);
    console.log("Quantity:", quantity);
    console.log("Price:", price);

    if (true) {
        let discount = 20;
        const gst = gstRate;

        console.log("Discount:", discount);
        console.log("GST:", gst);
    }
}

// Function Declaration
function calculateTotal(price, quantity) {
    return price * quantity;
}

// Function Expression
const calculateGST = function(amount) {
    return amount * gstRate / 100;
};

// Arrow Function
const calculateDiscount = (amount) =>
    amount * 10 / 100;

// IIFE
(function() {
    console.log("Canteen Application Initialized");
})();

// Test Functions
function testFunctions() {
    console.log("Total:", calculateTotal(100, 2));
    console.log("GST:", calculateGST(500));
    console.log("Discount:", calculateDiscount(500));
}

// Add Food to Cart
function addToCart(name, price) {
    price = Number(price);

    if (!name || !Number.isFinite(price) || price < 0) {
        alert("Invalid food item or price!");
        return;
    }

    let item = cart.find(food => food.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();
}

// Display Shopping Cart
function displayCart() {
    const cartDiv = document.getElementById("cart-items");
    const subtotalElement = document.getElementById("subtotal");
    const gstElement = document.getElementById("gst");
    const totalElement = document.getElementById("total");

    if (!cartDiv || !subtotalElement ||
        !gstElement || !totalElement) {
        console.error("Cart HTML elements are missing.");
        return;
    }

    cartDiv.innerHTML = "";

    let subtotal = 0;

    cart.forEach((item, index) => {
        let itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        let row = document.createElement("div");
        row.className = "cart-row";

        let description = document.createElement("span");
        description.textContent =
            `${item.name} - ₹${item.price.toFixed(2)}`;

        let decrease = document.createElement("button");
        decrease.textContent = "-";
        decrease.type = "button";
        decrease.setAttribute(
            "aria-label",
            `Decrease ${item.name} quantity`
        );
        decrease.onclick = () => changeQuantity(index, -1);

        let quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        let increase = document.createElement("button");
        increase.textContent = "+";
        increase.type = "button";
        increase.setAttribute(
            "aria-label",
            `Increase ${item.name} quantity`
        );
        increase.onclick = () => changeQuantity(index, 1);

        let remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.type = "button";
        remove.setAttribute(
            "aria-label",
            `Remove ${item.name} from cart`
        );
        remove.onclick = () => removeItem(index);

        row.append(
            description,
            decrease,
            quantity,
            increase,
            remove
        );

        cartDiv.appendChild(row);
    });

    if (cart.length === 0) {
        cartDiv.textContent = "Your cart is empty.";
    }

    let gst = subtotal * gstRate / 100;
    let total = subtotal + gst;

    subtotalElement.textContent = subtotal.toFixed(2);
    gstElement.textContent = gst.toFixed(2);
    totalElement.textContent = total.toFixed(2);

    cartItems = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );
}

// Change Quantity
function changeQuantity(index, amount) {
    if (!cart[index]) return;
    if (!Number.isInteger(amount)) return;

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

// Remove Item
function removeItem(index) {
    if (index < 0 || index >= cart.length) return;

    cart.splice(index, 1);
    displayCart();
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let customerName = prompt("Enter your name:");

    if (customerName === null ||
        customerName.trim() === "") {
        alert("Please enter your name.");
        return;
    }

    let subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    let billTotal = (
        subtotal + subtotal * gstRate / 100
    ).toFixed(2);

    let confirmOrder = confirm(
        "Hello " + customerName.trim() +
        "! Your total bill is ₹" +
        billTotal +
        ". Confirm your order?"
    );

    if (confirmOrder) {
        alert(
            "Thank you " + customerName.trim() +
            "! Your order has been placed successfully."
        );

        cart = [];
        displayCart();
    } else {
        alert("Order cancelled.");
    }
}

// Alert Function
function showAlert() {
    alert("Welcome to Campus Canteen!");
}

// Confirm Function
function showConfirm() {
    let answer = confirm("Do you want to continue?");
    alert("Your answer: " + answer);
}

// Prompt Function
function showPrompt() {
    let name = prompt("Enter your name:");

    if (name !== null && name.trim() !== "") {
        alert("Welcome " + name.trim());
    } else {
        alert("Name was not entered.");
    }
}

// Event Handling
function initializeCanteenPage() {
    let triggerButton =
        document.getElementById("triggerButton");

    let triggerMessage =
        document.getElementById("triggerMessage");

    if (triggerButton && triggerMessage &&
        !triggerButton.dataset.listenerAttached) {

        triggerButton.addEventListener("click", function() {
            triggerMessage.textContent =
                "Event Triggered Successfully!";
        });

        triggerButton.dataset.listenerAttached = "true";
    }

    displayCart();
}

// Run After HTML Loads
if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializeCanteenPage,
        { once: true }
    );
} else {
    initializeCanteenPage();
}

// Typewriter Animation using Typed.js

document.addEventListener("DOMContentLoaded", function () {

    const typewriter = document.getElementById("typewriter");

    if (typewriter && typeof Typed !== "undefined") {

        new Typed("#typewriter", {
            strings: [
                "Fresh Food, Best Quality!",
                "Enjoy Delicious Meals!",
                "Affordable Prices!",
                "Welcome to RGUKT Canteen!"
            ],

            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 1000,
            loop: true,
            showCursor: true,
            cursorChar: "|"
        });

    }

});

/* =====================================
   PARTICLES.JS ANIMATION ON HOME PAGE
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Check whether Particles.js library is loaded
    if (typeof particlesJS !== "undefined") {

        particlesJS("particles-js", {

            particles: {

                // Number of particles
                number: {
                    value: 100,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },

                // Golden theme colours
                color: {
                    value: ["#d4a017", "#8a6500", "#f4c542"]
                },

                // Particle shape
                shape: {
                    type: "circle"
                },

                // Particle transparency
                opacity: {
                    value: 0.7,
                    random: true
                },

                // Particle size
                size: {
                    value: 8,
                    random: true
                },

                // Connecting lines
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#d4a017",
                    opacity: 0.4,
                    width: 1.5
                },

                // Particle movement
                move: {
                    enable: true,
                    speed: 2,
                    direction: "none",
                    random: false,
                    straight: false,
                    out_mode: "out",
                    bounce: false
                }
            },

            // Mouse interaction
            interactivity: {

                detect_on: "canvas",

                events: {

                    onhover: {
                        enable: true,
                        mode: "grab"
                    },

                    onclick: {
                        enable: true,
                        mode: "push"
                    },

                    resize: true
                },

                // Interaction settings
                modes: {

                    grab: {
                        distance: 140,
                        line_linked: {
                            opacity: 0.5
                        }
                    },

                    push: {
                        particles_nb: 5
                    }
                }
            },

            // High-resolution support
            retina_detect: true

        });

    } else {
        console.log("Particles.js library not loaded.");
    }

});
// Vanilla Tilt Animation

document.addEventListener("DOMContentLoaded", function () {

    if (typeof VanillaTilt !== "undefined") {

        VanillaTilt.init(
            document.querySelectorAll(".food-card[data-tilt]"),
            {
                max: 15,
                speed: 400,
                glare: true,
                "max-glare": 0.3,
                scale: 1.05,
                perspective: 1000
            }
        );

    }

});

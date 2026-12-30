
// =====================================
// MODULE 1: VARIABLES AND SCOPE
// =====================================

// Global Scope
const canteenName = "Campus Canteen";
let foodItem = "Chicken Biryani";
let price = 150;
let quantity = 2;

// Demonstrating var, let and const
var studentName = "Student";
let cartItems = 5;
const gstRate = 5;

// Function to explore variables and scope
function exploreVariables() {

    // Function Scope
    function calculateBill() {
        var total = price * quantity;
        console.log("Function Scope - Total Bill:", total);
    }

    calculateBill();

    // Block Scope
    if (true) {
        let discount = 50;
        const gst = 5;

        console.log("Block Scope - Discount:", discount);
        console.log("Block Scope - GST:", gst);
    }

    // Lexical Scope
    function cart() {
        let cartTotal = 500;

        function displayTotal() {
            console.log("Lexical Scope - Cart Total:", cartTotal);
        }

        displayTotal();
    }

    cart();

    // Display Global Variables
    console.log("Global Scope - Canteen:", canteenName);
    console.log("Food Item:", foodItem);
    console.log("Price:", price);
    console.log("Quantity:", quantity);

    console.log("var:", studentName);
    console.log("let:", cartItems);
    console.log("const:", gstRate);

    // Display on webpage
    document.getElementById("variableResult").innerHTML =
        "<strong>Variables and Scope Demonstrated!</strong><br>" +
        "Canteen: " + canteenName + "<br>" +
        "Food Item: " + foodItem + "<br>" +
        "Price: ₹" + price + "<br>" +
        "Quantity: " + quantity + "<br>" +
        "Total: ₹" + (price * quantity);

}

// =====================================
// MODULE 2: JAVASCRIPT FUNCTIONS
// =====================================

// A. Function Declaration
function functionDeclaration() {

    function calculateTotal(price, quantity) {
        return price * quantity;
    }

    let total = calculateTotal(100, 2);

    console.log("Function Declaration:", total);

    document.getElementById("functionResult").innerHTML =
        "Function Declaration: Total = ₹" + total;
}


// B. Function Expression
function functionExpression() {

    const calculateGST = function(amount) {
        return amount * 0.05;
    };

    let gst = calculateGST(500);

    console.log("Function Expression - GST:", gst);

    document.getElementById("functionResult").innerHTML =
        "Function Expression: GST = ₹" + gst;
}


// C. Arrow Function
function arrowFunction() {

    const calculateDiscount = (amount) => amount * 0.10;

    let discount = calculateDiscount(500);

    console.log("Arrow Function - Discount:", discount);

    document.getElementById("functionResult").innerHTML =
        "Arrow Function: Discount = ₹" + discount;
}


// D. Anonymous Function
function anonymousFunction() {

    document.getElementById("functionResult").innerHTML =
        "Anonymous Function: Button clicked successfully!";

    console.log("Anonymous Function executed");

}


// E. Immediately Invoked Function Expression (IIFE)
function iifeFunction() {

    (function() {
        console.log("IIFE executed immediately!");

        document.getElementById("functionResult").innerHTML =
            "IIFE: Canteen Application Initialized!";
    })();

}


// =====================================
// FUNCTIONS BASED ON PARAMETERS
// AND RETURN VALUES
// =====================================

// 1. Function with Parameters
function addToCart(item, quantity) {

    console.log("Item:", item);
    console.log("Quantity:", quantity);

}


// 2. Function without Parameters
function welcome() {

    console.log("Welcome to Campus Canteen");

}


// 3. Function with Return Value
function calculateBill(price, quantity) {

    return price * quantity;

}


// 4. Function without Return Value
function showMessage() {

    console.log("Order placed successfully");

}


// Testing the four categories
addToCart("Biryani", 2);

welcome();

let bill = calculateBill(100, 3);

console.log("Calculated Bill:", bill);

showMessage();

// =====================================
// MODULE 3: JAVASCRIPT EVENTS
// =====================================

// A. Mouse Events

const mouseButton = document.getElementById("mouseBtn");

// Click Event
mouseButton.addEventListener("click", function() {
    document.getElementById("eventResult").innerHTML =
        "Mouse Click Event Triggered!";
    console.log("Mouse clicked");
});

// Double Click Event
mouseButton.addEventListener("dblclick", function() {
    document.getElementById("eventResult").innerHTML =
        "Double Click Event Triggered!";
    console.log("Mouse double clicked");
});

// Mouse Over Event
mouseButton.addEventListener("mouseover", function() {
    this.style.backgroundColor = "green";
});

// Mouse Out Event
mouseButton.addEventListener("mouseout", function() {
    this.style.backgroundColor = "#ed853f";
});

// Mouse Down Event
mouseButton.addEventListener("mousedown", function() {
    console.log("Mouse button pressed");
});

// Mouse Up Event
mouseButton.addEventListener("mouseup", function() {
    console.log("Mouse button released");
});

// Mouse Move Event
mouseButton.addEventListener("mousemove", function() {
    console.log("Mouse pointer is moving");
});


// B. Keyboard Events

const keyboardInput = document.getElementById("keyboardInput");

// Keydown Event
document.addEventListener("keydown", function(event) {
    console.log("Key Pressed:", event.key);
});

// Keyup Event
keyboardInput.addEventListener("keyup", function() {
    document.getElementById("eventResult").innerHTML =
        "You typed: " + keyboardInput.value;
});


// C. Form Events

const eventForm = document.getElementById("eventForm");
const studentNameInput = document.getElementById("studentName");

// Submit Event
eventForm.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("eventResult").innerHTML =
        "Welcome, " + studentNameInput.value + "! Form submitted.";

    console.log("Form submitted");
});

// Input Event
studentNameInput.addEventListener("input", function() {
    console.log("Input value:", this.value);
});

// Change Event
studentNameInput.addEventListener("change", function() {
    console.log("Name changed:", this.value);
});

// Focus Event
studentNameInput.addEventListener("focus", function() {
    this.style.backgroundColor = "#fff2e5";
});

// Blur Event
studentNameInput.addEventListener("blur", function() {
    this.style.backgroundColor = "white";
});


// D. Window and Document Events

// DOMContentLoaded Event
document.addEventListener("DOMContentLoaded", function() {
    console.log("Page is ready!");
});

// Load Event
window.addEventListener("load", function() {
    console.log("All page resources loaded!");
});

// Resize Event
window.addEventListener("resize", function() {
    console.log("Window width:", window.innerWidth);
});

// Scroll Event
window.addEventListener("scroll", function() {
    console.log("Page is scrolling");
});
// MODULE 4: JAVASCRIPT EVENT TRIGGERS AND EVENT HANDLING

// 1. Inline Event
function inlineEvent() {
    document.getElementById("triggerResult").innerHTML =
        "Inline Event: Event triggered using onclick in HTML.";

    console.log("Inline event executed");
}


// 2. DOM Event Property
const domButton = document.getElementById("domBtn");

domButton.onclick = function() {
    document.getElementById("triggerResult").innerHTML =
        "DOM Event: Event handled using onclick property.";

    console.log("DOM event executed");
};


// 3. Add Event Listener
const listenerButton = document.getElementById("listenerBtn");

function showListenerMessage() {
    document.getElementById("triggerResult").innerHTML =
        "addEventListener(): Event listener executed!";

    console.log("Event listener executed");
}

listenerButton.addEventListener("click", showListenerMessage);


// 4. Remove Event Listener
const removeButton = document.getElementById("removeBtn");

removeButton.addEventListener("click", function() {

    listenerButton.removeEventListener("click", showListenerMessage);

    document.getElementById("triggerResult").innerHTML =
        "Event Listener Removed Successfully!";

    console.log("Event listener removed");
});


// 5. Programmatic Event Trigger using click()
const autoTriggerButton = document.getElementById("autoAddBtn");

autoTriggerButton.addEventListener("click", function() {

    listenerButton.click();

    console.log("Button click triggered programmatically");
});


// 6. dispatchEvent() Demonstration
const eventDemoCart = document.getElementById("cart");

eventDemoCart.addEventListener("cartUpdated", function() {

    console.log("Custom cartUpdated event dispatched!");

});


// 7. Generate Custom Event
const customEventButton = document.getElementById("customEventBtn");

customEventButton.addEventListener("click", function() {

    const orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            orderId: 101,
            status: "Successful"
        }
    });

    document.dispatchEvent(orderEvent);

});


// Listen for the custom order event
document.addEventListener("orderPlaced", function(event) {

    document.getElementById("triggerResult").innerHTML =
        "Custom Event Generated! Order ID: " +
        event.detail.orderId +
        " | Status: " +
        event.detail.status;

    console.log("Custom Event Details:", event.detail);

});


// Trigger cartUpdated using dispatchEvent()
customEventButton.addEventListener("click", function() {

    const cartEvent = new Event("cartUpdated");

    eventDemoCart.dispatchEvent(cartEvent);

});
// MODULE 5: JAVASCRIPT POPUP BOXES

// 1. Alert Box
function showAlert() {
    alert("Welcome to Campus Canteen!");

    document.getElementById("popupResult").innerHTML =
        "Alert box displayed successfully!";
}


// 2. Confirm Box
function confirmOrder() {

    let result = confirm("Do you want to confirm your order?");

    if (result) {
        document.getElementById("popupResult").innerHTML =
            "You confirmed your order!";

        alert("Order confirmed successfully!");
    } else {
        document.getElementById("popupResult").innerHTML =
            "You cancelled your order.";
    }
}


// 3. Prompt Box
function getCustomerName() {

    let customerName = prompt("Please enter your name:");

    if (customerName !== null && customerName.trim() !== "") {

        document.getElementById("popupResult").innerHTML =
            "Welcome, " + customerName + "!";

    } else {

        document.getElementById("popupResult").innerHTML =
            "No customer name entered.";
    }
}
// MODULE 6: FOOD MENU AND SHOPPING CART

// Food menu
const canteenMenu = [
    { id: 1, name: "Veg Fried Rice", price: 80 },
    { id: 2, name: "Chicken Biryani", price: 150 },
    { id: 3, name: "Masala Dosa", price: 60 },
    { id: 4, name: "Sandwich", price: 50 },
    { id: 5, name: "Fresh Juice", price: 40 }
];

// Shopping cart
let shoppingCart = [];


// 1. Display food items dynamically

function displayFoodMenu(items = canteenMenu) {

    const foodContainer = document.getElementById("foodItems");

    foodContainer.innerHTML = "";

    items.forEach(function(item) {

        const foodCard = document.createElement("div");

        foodCard.className = "food-card";

        // Vanilla Tilt attributes
        foodCard.setAttribute("data-tilt", "");
        foodCard.setAttribute("data-tilt-max", "15");
        foodCard.setAttribute("data-tilt-speed", "400");
        foodCard.setAttribute("data-tilt-glare", "");
        foodCard.setAttribute("data-tilt-max-glare", "0.3");

        foodCard.innerHTML = `
            <h3>${item.name}</h3>
            <p>Price: ₹${item.price}</p>
            <button class="add-to-cart" data-id="${item.id}">
                Add to Cart
            </button>
        `;

        foodContainer.appendChild(foodCard);

        // Initialize Vanilla Tilt
        VanillaTilt.init(foodCard, {
            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.3,
            scale: 1.03
        });

    });

}


// 2. Function Declaration: Calculate item subtotal
function calculateItemSubtotal(price, quantity) {
    return price * quantity;
}


// 3. Function Expression: Calculate GST
const calculateCartGST = function(amount) {
    return amount * (gstRate / 100);
};


// 4. Arrow Function: Calculate 10% discount
const applyCartDiscount = (amount) => amount * 0.10;


// 5. Add food item to cart
function addFoodToCart(itemId) {

    const selectedItem = canteenMenu.find(function(item) {
        return item.id === itemId;
    });

    if (!selectedItem) {
        return;
    }

    const existingItem = shoppingCart.find(function(item) {
        return item.id === itemId;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        shoppingCart.push({
            ...selectedItem,
            quantity: 1
        });
    }

    displayShoppingCart();

    // Notify the cart that an item was added
    const itemAddedEvent = new Event("itemAdded");

    document.getElementById("cart").dispatchEvent(itemAddedEvent);

    // Also notify the cartUpdated listener from Module 4
    document.getElementById("cart").dispatchEvent(
        new Event("cartUpdated")
    );

    console.log(selectedItem.name + " added to cart");
}


// 6. Display shopping cart
function displayShoppingCart() {

    const cartContainer = document.getElementById("cart");

    if (shoppingCart.length === 0) {

        cartContainer.innerHTML = "<p>Your cart is empty.</p>";

        updateBillDetails();

        return;
    }

    cartContainer.innerHTML = shoppingCart.map(function(item) {

        const subtotal = calculateItemSubtotal(
            item.price,
            item.quantity
        );

        return `
            <div class="cart-item">
                <h4>${item.name}</h4>

                <p>Price: ₹${item.price}</p>

                <p>Subtotal: ₹${subtotal}</p>

                <button class="decrease-quantity" data-id="${item.id}">
                    -
                </button>

                <input
                    type="number"
                    class="cart-quantity"
                    data-id="${item.id}"
                    min="1"
                    value="${item.quantity}"
                >

                <button class="increase-quantity" data-id="${item.id}">
                    +
                </button>

                <button class="remove-item" data-id="${item.id}">
                    Remove Item
                </button>
            </div>
        `;

    }).join("");

    updateBillDetails();
}


// 7. Calculate and display the final bill
function updateBillDetails() {

    let totalAmount = 0;

    shoppingCart.forEach(function(item) {

        totalAmount += calculateItemSubtotal(
            item.price,
            item.quantity
        );

    });

    const discount = applyCartDiscount(totalAmount);

    const amountAfterDiscount = totalAmount - discount;

    const gst = calculateCartGST(amountAfterDiscount);

    const finalAmount = amountAfterDiscount + gst;

    document.getElementById("billDetails").innerHTML = `
        <p>Subtotal: ₹${totalAmount.toFixed(2)}</p>
        <p>Discount (10%): -₹${discount.toFixed(2)}</p>
        <p>GST (${gstRate}%): ₹${gst.toFixed(2)}</p>
        <h3>Final Amount: ₹${finalAmount.toFixed(2)}</h3>
    `;
}


// 8. Handle Add to Cart buttons using click events
document.getElementById("foodItems").addEventListener("click", function(event) {

    if (event.target.classList.contains("add-to-cart")) {

        const itemId = Number(event.target.dataset.id);

        addFoodToCart(itemId);

    }

});


// 9. Handle quantity and remove buttons
document.getElementById("cart").addEventListener("click", function(event) {

    const itemId = Number(event.target.dataset.id);

    const selectedItem = shoppingCart.find(function(item) {
        return item.id === itemId;
    });

    if (!selectedItem) {
        return;
    }

    if (event.target.classList.contains("increase-quantity")) {

        selectedItem.quantity++;

    }

    if (event.target.classList.contains("decrease-quantity")) {

        if (selectedItem.quantity > 1) {
            selectedItem.quantity--;
        }

    }

    if (event.target.classList.contains("remove-item")) {

        shoppingCart = shoppingCart.filter(function(item) {
            return item.id !== itemId;
        });

    }

    displayShoppingCart();

});


// 10. Change event: Update quantity using the input field
document.getElementById("cart").addEventListener("change", function(event) {

    if (event.target.classList.contains("cart-quantity")) {

        const itemId = Number(event.target.dataset.id);

        const selectedItem = shoppingCart.find(function(item) {
            return item.id === itemId;
        });

        if (selectedItem) {

            const newQuantity = Number(event.target.value);

            selectedItem.quantity = Math.max(1, Math.floor(newQuantity) || 1);

            displayShoppingCart();

        }

    }

});


// 11. Input event: Search food items
document.getElementById("foodSearch").addEventListener("input", function() {

    const searchText = this.value.toLowerCase();

    const filteredItems = canteenMenu.filter(function(item) {

        return item.name.toLowerCase().includes(searchText);

    });

    displayFoodMenu(filteredItems);

});


// 12. Automatically add an item using click()
document.getElementById("autoAddBtn").addEventListener("click", function() {

    const firstAddButton = document.querySelector(".add-to-cart");

    if (firstAddButton) {
        firstAddButton.click();
    } else {
        console.log("No food item available to add.");
    }

});


// 13. Place order
let nextOrderId = 1;

function placeOrder() {

    if (shoppingCart.length === 0) {

        alert("Your cart is empty. Please add food items first.");

        return;
    }

    const confirmation = confirm("Do you want to place this order?");

    if (!confirmation) {

        alert("Order cancelled.");

        return;
    }

    const customerName = prompt("Enter your name:");

    if (customerName === null || customerName.trim() === "") {

        alert("Please enter a valid customer name. Order not placed.");

        return;
    }

    let totalAmount = 0;

    shoppingCart.forEach(function(item) {

        totalAmount += calculateItemSubtotal(
            item.price,
            item.quantity
        );

    });

    const discount = applyCartDiscount(totalAmount);

    const amountAfterDiscount = totalAmount - discount;

    const gst = calculateCartGST(amountAfterDiscount);

    const finalAmount = amountAfterDiscount + gst;

    const orderId = nextOrderId++;

    document.getElementById("billDetails").innerHTML = `
        <h3>Order Bill</h3>
        <p>Canteen: ${canteenName}</p>
        <p>Customer: ${customerName.trim()}</p>
        <p>Order ID: ${orderId}</p>
        <p>Subtotal: ₹${totalAmount.toFixed(2)}</p>
        <p>Discount: -₹${discount.toFixed(2)}</p>
        <p>GST: ₹${gst.toFixed(2)}</p>
        <h3>Final Amount: ₹${finalAmount.toFixed(2)}</h3>
        <p>Order Status: Successful</p>
    `;

    // Generate custom event after order placement
    document.dispatchEvent(new CustomEvent("orderPlaced", {
        detail: {
            orderId: orderId,
            status: "Success"
        }
    }));

    alert(
        "Thank you, " + customerName.trim() +
        "! Your order has been placed successfully."
    );

    shoppingCart = [];

    displayShoppingCart();

}


// 14. IIFE: Initialize the canteen application
(function initializeCanteenApp() {

    displayFoodMenu();

    displayShoppingCart();

    console.log("Campus Canteen Application Initialized!");

})();
document.getElementById("cart").addEventListener("itemAdded", function() {
    console.log("Cart updated: New item added!");
});
// Typewriter.js Animation

const typewriter = new Typewriter('#typewriter', {
    loop: true,
    delay: 75,
    deleteSpeed: 50
});

typewriter
    .typeString('Welcome to RGUKT Canteen!')
    .pauseFor(1500)
    .deleteAll()
    .typeString('Order Your Favourite Food!')
    .pauseFor(1500)
    .deleteAll()
    .typeString('Fresh Food, Happy Campus!')
    .pauseFor(1500)
    .deleteAll()
    .typeString('Delicious Meals, Just a Click Away!')
    .pauseFor(1500)
    .deleteAll()
    .start();
    // Particles.js Background Animation

particlesJS("particles-js", {
    "particles": {
        "number": {
            "value": 60,
            "density": {
                "enable": true,
                "value_area": 800
            }
        },

        "color": {
            "value": "#f18b65"
        },

        "shape": {
            "type": "circle"
        },

        "opacity": {
            "value": 0.6
        },

        "size": {
            "value": 3
        },

        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#f18b65",
            "opacity": 0.4,
            "width": 1
        },

        "move": {
            "enable": true,
            "speed": 2,
            "direction": "none",
            "random": false,
            "straight": false,
            "out_mode": "out"
        }
    },

    "interactivity": {
        "detect_on": "canvas",

        "events": {
            "onhover": {
                "enable": true,
                "mode": "grab"
            },

            "onclick": {
                "enable": true,
                "mode": "push"
            }
        },

        "modes": {
            "grab": {
                "distance": 140
            },

            "push": {
                "particles_nb": 4
            }
        }
    },

    "retina_detect": true
});


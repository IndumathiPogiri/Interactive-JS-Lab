const canteenName = "Campus Bites";
const gstRate = 5;
let cartItems = 0;
console.log("Canteen Name:", canteenName);
console.log("GST Rate:", gstRate);
function exploreVariables() {
    var foodItem = "Veg Fried Rice";
    let price = 80;
    const quantity = 2;
    function calculateBill() {
        let total = price * quantity;
        console.log("Function Scope Total:", total);
        return total;
    }
    if (true) {
        let discount = 20;
        const gst = 5;
        console.log("Discount:", discount);
        console.log("GST:", gst);
    }
    function cart() {
        let total = 500;
        function displayTotal() {
            console.log("Lexical Scope Total:", total);
        }
        displayTotal();
    }
    cart();
    let result = calculateBill();
    document.getElementById("variableOutput").innerHTML =
        "Food Item: " + foodItem +
        "<br>Price: ₹" + price +
        "<br>Quantity: " + quantity +
        "<br>Total: ₹" + result;
}
function calculateTotal(price, quantity) {
    return price * quantity;
}
function runDeclaration() {
    let total = calculateTotal(100, 2);
    document.getElementById("functionOutput").innerHTML =
        "Function Declaration<br>Total = ₹" + total;
}
const calculateGST = function(amount) {
    return amount * 0.05;
};
function runExpression() {
    let gst = calculateGST(500);
    document.getElementById("functionOutput").innerHTML =
        "Function Expression<br>GST = ₹" + gst;
}
const calculateDiscount = (amount) => amount * 0.10;
function runArrow() {
    let discount = calculateDiscount(500);
    document.getElementById("functionOutput").innerHTML =
        "Arrow Function<br>Discount = ₹" + discount;
}
document.getElementById("anonymousBtn").addEventListener("click", function() {
    document.getElementById("functionOutput").textContent =
        "Anonymous Function Executed!";
});
(function() {
    console.log("Campus Bites Started");
})();
function runIIFE() {
    (function() {
        document.getElementById("functionOutput").textContent =
            "IIFE Executed Successfully!";
    })();
}
function welcome() {
    document.getElementById("functionOutput").textContent =
        "Welcome to Campus Bites!";
}
const mouseBox = document.getElementById("mouseBox");
const mouseOutput = document.getElementById("mouseOutput");
mouseBox.addEventListener("click", function() {
    mouseOutput.textContent = "Mouse Clicked!";
});
mouseBox.addEventListener("dblclick", function() {
    mouseOutput.textContent = "Mouse Double Clicked!";
});
mouseBox.addEventListener("mouseover", function() {
    mouseBox.classList.add("active");
    mouseOutput.textContent = "Mouse Over!";
});

mouseBox.addEventListener("mouseout", function() {
    mouseBox.classList.remove("active");
    mouseOutput.textContent = "Mouse Out!";
});

mouseBox.addEventListener("mousedown", function() {
    mouseOutput.textContent = "Mouse Down!";
});

mouseBox.addEventListener("mouseup", function() {
    mouseOutput.textContent = "Mouse Up!";
});

mouseBox.addEventListener("mousemove", function(event) {
    mouseOutput.textContent =
        "X: " + event.offsetX + " Y: " + event.offsetY;
});

const keyboardInput = document.getElementById("keyboardInput");
const keyboardOutput = document.getElementById("keyboardOutput");

keyboardInput.addEventListener("keydown", function(event) {
    keyboardOutput.textContent = "Key Down: " + event.key;
});

keyboardInput.addEventListener("keyup", function(event) {
    keyboardOutput.textContent = "Key Up: " + event.key;
});

const demoForm = document.getElementById("demoForm");
const demoName = document.getElementById("demoName");
const formOutput = document.getElementById("formOutput");

demoName.addEventListener("input", function() {
    formOutput.textContent = "You entered: " + demoName.value;
});

demoName.addEventListener("focus", function() {
    demoName.style.backgroundColor = "#DCE9DF";
});

demoName.addEventListener("blur", function() {
    demoName.style.backgroundColor = "white";
});

demoName.addEventListener("change", function() {
    console.log("Name Changed:", demoName.value);
});

demoForm.addEventListener("submit", function(event) {
    event.preventDefault();

    formOutput.textContent =
        "Welcome " + demoName.value + "! Form Submitted.";
});

window.addEventListener("resize", function() {

    document.getElementById("windowOutput").textContent =
        "Width: " + window.innerWidth +
        " Height: " + window.innerHeight;

});

window.addEventListener("scroll", function() {
    console.log("Scroll Position:", window.scrollY);
});

window.addEventListener("load", function() {
    console.log("Page Loaded Successfully!");
});

document.addEventListener("DOMContentLoaded", function() {
    console.log("HTML Document Loaded!");
});

function inlineEvent() {
    document.getElementById("triggerOutput").textContent =
        "Inline Event Executed!";
}
document.getElementById("domEventBtn").onclick = function() {

    document.getElementById("triggerOutput").textContent =
        "DOM Event Property Executed!";

};

const listenerBtn = document.getElementById("listenerBtn");

function showListenerMessage() {
    document.getElementById("triggerOutput").textContent =
        "Event Listener Executed!";
}

listenerBtn.addEventListener("click", showListenerMessage);


document.getElementById("removeListenerBtn").addEventListener("click", function() {

    listenerBtn.removeEventListener("click", showListenerMessage);

    document.getElementById("triggerOutput").textContent =
        "Event Listener Removed!";

});


document.getElementById("actualAddBtn").addEventListener("click", function() {

    document.getElementById("triggerOutput").textContent =
        "Sample Item Added!";

});

document.getElementById("autoClickBtn").addEventListener("click", function() {
    document.getElementById("actualAddBtn").click();
});


document.getElementById("cart").addEventListener("itemAdded", function() {

    document.getElementById("triggerOutput").textContent =
        "Custom Cart Event Received!";

});

document.getElementById("dispatchBtn").addEventListener("click", function() {

    let event = new Event("itemAdded");
    document.getElementById("cart").dispatchEvent(event);

});

document.addEventListener("orderPlaced", function(event) {

    document.getElementById("triggerOutput").textContent =
        "Order Status: " + event.detail.status +
        " | Order ID: " + event.detail.orderId;

});

document.getElementById("customEventBtn").addEventListener("click", function() {

    let orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            orderId: 101,
            status: "Success"
        }
    });

    document.dispatchEvent(orderEvent);

});
function showAlert() {

    alert("Welcome to Campus Bites!");

    document.getElementById("popupOutput").textContent =
        "Alert Box Executed.";

}
function showConfirm() {

    let result = confirm("Do you want to continue?");

    if (result == true) {
        document.getElementById("popupOutput").textContent =
            "You clicked OK.";
    } else {
        document.getElementById("popupOutput").textContent =
            "You clicked Cancel.";
    }

}

function showPrompt() {

    let name = prompt("Enter your name:");

    if (name != null && name.trim() != "") {

        document.getElementById("popupOutput").textContent =
            "Welcome " + name + "!";

    } else {

        document.getElementById("popupOutput").textContent =
            "Name not entered.";

    }

}
const foodItems = [
    { id: 1, name: "Veg Fried Rice", price: 80 },
    { id: 2, name: "Chicken Biryani", price: 150 },
    { id: 3, name: "Masala Dosa", price: 60 },
    { id: 4, name: "Sandwich", price: 50 },
    { id: 5, name: "Fresh Juice", price: 40 }
];

let cart = [];

function calculateSubtotal(price, quantity) {
    return price * quantity;
}

const calculateCartGST = function(amount) {
    return amount * gstRate / 100;
};

const calculateCartDiscount = (amount) => amount * 0.10;

function addToCart(id) {

    let food = null;
    for (let i = 0; i < foodItems.length; i++) {

        if (foodItems[i].id == id) {
            food = foodItems[i];
            break;
        }

    }

    if (food == null) {
        return;
    }
    let found = false;

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id == id) {
            cart[i].quantity++;
            found = true;
            break;
        }

    }
    if (found == false) {

        cart.push({
            id: food.id,
            name: food.name,
            price: food.price,
            quantity: 1
        });

    }

    renderCart();
    let event = new Event("itemAdded");
    document.getElementById("cart").dispatchEvent(event);

    console.log(food.name + " added to cart.");

}

let addButtons = document.querySelectorAll(".add-btn");

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let id = Number(button.dataset.id);
        addToCart(id);

    });

});

function increaseQuantity(id) {

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id == id) {
            cart[i].quantity++;
            break;
        }

    }

    renderCart();

}

function decreaseQuantity(id) {

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id == id) {

            cart[i].quantity--;

            if (cart[i].quantity <= 0) {
                cart.splice(i, 1);
            }

            break;
        }

    }

    renderCart();

}

function removeItem(id) {

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id == id) {
            cart.splice(i, 1);
            break;
        }

    }

    renderCart();

}

function renderCart() {

    let cartBox = document.getElementById("cartItems");

    let subtotal = 0;
    let totalQuantity = 0;

    cartBox.innerHTML = "";

    if (cart.length == 0) {

        cartBox.innerHTML =
            '<p class="empty-cart">Your cart is empty. Add some food!</p>';

    } else {

        for (let i = 0; i < cart.length; i++) {

            let item = cart[i];

            let itemTotal = calculateSubtotal(item.price, item.quantity);

            subtotal = subtotal + itemTotal;
            totalQuantity = totalQuantity + item.quantity;

            let cartItem = document.createElement("div");

            cartItem.className = "cart-item";

            cartItem.innerHTML = `
                <div>
                    <h4>${item.name}</h4>
                    <small>₹${item.price} each</small>
                </div>

                <div class="quantity-controls">
                    <button onclick="decreaseQuantity(${item.id})">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="increaseQuantity(${item.id})">+</button>
                </div>

                <strong>₹${itemTotal.toFixed(2)}</strong>

                <button class="remove-btn"
                    onclick="removeItem(${item.id})">
                    Remove
                </button>
            `;

            cartBox.appendChild(cartItem);

        }

    }

    let discount = calculateCartDiscount(subtotal);

    let amount = subtotal - discount;

    let gst = calculateCartGST(amount);

    let grandTotal = amount + gst;

    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toFixed(2);

    document.getElementById("discount").textContent =
        "₹" + discount.toFixed(2);

    document.getElementById("gst").textContent =
        "₹" + gst.toFixed(2);

    document.getElementById("grandTotal").textContent =
        "₹" + grandTotal.toFixed(2);

    document.getElementById("cartCount").textContent =
        totalQuantity + " Items";

    cartItems = totalQuantity;

}

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {

    let searchValue = searchInput.value.toLowerCase();

    let cards = document.querySelectorAll(".food-card");

    cards.forEach(function(card) {

        let foodName = card.dataset.name;

        if (foodName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});

searchInput.addEventListener("keyup", function(event) {
    console.log("Key Released:", event.key);
});

document.getElementById("checkoutBtn").addEventListener("click", function() {

    if (cart.length == 0) {

        alert("Your cart is empty!");
        return;

    }

    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {
        subtotal = subtotal + calculateSubtotal(
            cart[i].price,
            cart[i].quantity
        );
    }

    let discount = calculateCartDiscount(subtotal);

    let amount = subtotal - discount;

    let gst = calculateCartGST(amount);

    let finalAmount = amount + gst;

    let result = confirm(
        "Your Final Bill is ₹" + finalAmount.toFixed(2) +
        "\nDo you want to place the order?"
    );

    if (result == true) {

        let customerName = prompt("Enter your name:");

        if (customerName == null || customerName.trim() == "") {

            alert("Please enter your name.");
            return;

        }

        customerName = customerName.trim();

        document.getElementById("orderOutput").textContent =
            "Thank you " + customerName +
            "! Your order has been placed successfully.";

        let orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                orderId: 101,
                status: "Success"
            }
        });

        document.dispatchEvent(orderEvent);

        alert(
            "Order Placed Successfully!" +
            "\nCustomer: " + customerName +
            "\nTotal: ₹" + finalAmount.toFixed(2)
        );

        cart = [];
        renderCart();

    } else {
        document.getElementById("orderOutput").textContent =
            "Order Cancelled. Continue Shopping!";
    }
});
(function() {
    console.log("Campus Bites Initialized Successfully!");
    renderCart();
})();
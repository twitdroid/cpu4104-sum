// PF JS

// Product Database

const products = [

    {
        id:1,
        name:"RGB Gaming Headset",
        price:59.99,
        category:"Headsets",
        image:"media/images/headset.webp",
        description:"Premium surround sound gaming headset with RGB lighting."
    },

    {
        id:2,
        name:"Mechanical Keyboard",
        price:79.99,
        category:"Keyboards",
        image:"media/images/keyboard.webp",
        description:"Mechanical RGB keyboard with tactile switches."
    },

    {
        id:3,
        name:"Gaming Mouse",
        price:44.99,
        category:"Mice",
        image:"media/images/mouse.webp",
        description:"High precision gaming mouse with adjustable DPI."
    },

    {
        id:4,
        name:"Gaming Chair",
        price:199.99,
        category:"Furniture",
        image:"media/images/chair.webp",
        description:"Ergonomic gaming chair with lumbar support."
    },

    {
        id:5,
        name:"27 Inch Gaming Monitor",
        price:299.99,
        category:"Monitors",
        image:"media/images/monitor.webp",
        description:"165Hz IPS gaming monitor with ultra-fast response."
    },

    {
        id:6,
        name:"USB Gaming Microphone",
        price:69.99,
        category:"Audio",
        image:"media/images/microphone.webp",
        description:"USB condenser microphone for streaming and gaming."
    },

    {
        id:7,
        name:"Wireless Controller",
        price:54.99,
        category:"Controllers",
        image:"media/images/controller.webp",
        description:"Wireless controller compatible with PC."
    },

    {
        id:8,
        name:"RGB Mouse Mat",
        price:24.99,
        category:"Accessories",
        image:"media/images/mousemat.webp",
        description:"Extended RGB mouse mat with anti-slip base."
    },

    {
        id:9,
        name:"Gaming Webcam",
        price:89.99,
        category:"Streaming",
        image:"media/images/webcam.webp",
        description:"1080p Full HD webcam for streaming."
    },

    {
        id:10,
        name:"RGB Speakers",
        price:64.99,
        category:"Audio",
        image:"media/images/speakers.webp",
        description:"Stereo gaming speakers with RGB lighting."
    },

    {
        id:11,
        name:"1TB NVMe SSD",
        price:109.99,
        category:"Storage",
        image:"media/images/ssd.webp",
        description:"High-speed PCIe Gen4 NVMe SSD."
    },

    {
        id:12,
        name:"Custom Keycap Set",
        price:39.99,
        category:"Accessories",
        image:"media/images/keycaps.webp",
        description:"Premium double-shot PBT keycaps."
    }

];

// Shopping Cart

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// DOM References

const productList =
document.getElementById("product-list");

const productDetails =
document.getElementById("product-details");

const cartItems =
document.getElementById("cart-items");

const cartTotal =
document.getElementById("cart-total");

const cartCount =
document.getElementById("cart-count");

// Upd Cart Count

function updateCartCount(){

    if(!cartCount) return;

    const totalItems = cart.reduce(
        (total,item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalItems;

}

// Display Products

function displayProducts(){

    if(!productList) return;

    productList.innerHTML = "";

    products.forEach(product => {

        const card =
        document.createElement("div");

        card.classList.add("product-card");

        card.innerHTML = `

            <a href="product-details.html?id=${product.id}">

                <img
                    src="${product.image}"
                    alt="${product.name}">

            </a>

            <h3>${product.name}</h3>

            <p class="category">
                ${product.category}
            </p>

            <p class="price">
                £${product.price.toFixed(2)}
            </p>

            <button
                class="add-btn"
                data-id="${product.id}">
                Add to Cart
            </button>

        `;

        productList.appendChild(card);

    });

}

// Prod Details Page

function displayProductDetails(){

    if(!productDetails) return;

    const params =
    new URLSearchParams(
        window.location.search
    );

    const productId =
    Number(params.get("id"));

    const product =
    products.find(
        item => item.id === productId
    );

    if(!product){

        productDetails.innerHTML =
        "<h2>Product not found.</h2>";

        return;

    }

    productDetails.innerHTML = `

        <img
            src="${product.image}"
            alt="${product.name}">

        <div class="product-info">

            <h2>${product.name}</h2>

            <p>
                Category:
                ${product.category}
            </p>

            <p class="price">
                £${product.price.toFixed(2)}
            </p>

            <p>
                ${product.description}
            </p>

            <button
                class="add-btn"
                data-id="${product.id}">
                Add to Cart
            </button>

        </div>

    `;

}

// SavCart

function saveCart(){

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();

}

// Add Prod to Cart

function addToCart(productId){

    const product =
    products.find(item => item.id === productId);

    if(!product) return;

    const existingItem =
    cart.find(item => item.id === productId);

    if(existingItem){

        existingItem.quantity++;

    }else{

        cart.push({

            ...product,

            quantity:1

        });

    }

    saveCart();

    displayCart();

}

// Incre Quant

function increaseQuantity(productId){

    const item =
    cart.find(product => product.id === productId);

    if(item){

        item.quantity++;

        saveCart();

        displayCart();

    }

}

// Decr Quant

function decreaseQuantity(productId){

    const item =
    cart.find(product => product.id === productId);

    if(!item) return;

    item.quantity--;

    if(item.quantity <= 0){

        removeFromCart(productId);

        return;

    }

    saveCart();

    displayCart();

}

// Remove Prod

function removeFromCart(productId){

    cart = cart.filter(

        item => item.id !== productId

    );

    saveCart();

    displayCart();

}

// Add Btn Events

document.addEventListener("click", function(event){

    // Add to Cart

    if(event.target.classList.contains("add-btn")){

        const productId =
        Number(event.target.dataset.id);

        addToCart(productId);

    }

    // Increase Quantity

    if(event.target.classList.contains("increase")){

        const productId =
        Number(event.target.dataset.id);

        increaseQuantity(productId);

    }

    // Decrease Quantity

    if(event.target.classList.contains("decrease")){

        const productId =
        Number(event.target.dataset.id);

        decreaseQuantity(productId);

    }

    // Remove Item

    if(event.target.classList.contains("remove")){

        const productId =
        Number(event.target.dataset.id);

        removeFromCart(productId);

    }

});

// Dis Shop Cart

function displayCart(){

    if(!cartItems) return;

    cartItems.innerHTML = "";

    // Empty Cart

    if(cart.length === 0){

        cartItems.innerHTML = `

            <div class="empty-cart">

                <h3>Your cart is empty.</h3>

                <p>Add some gaming products to begin shopping.</p>

            </div>

        `;

        if(cartTotal){

            cartTotal.textContent = "£0.00";

        }

        return;

    }

    let total = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

        const cartCard =
        document.createElement("div");

        cartCard.classList.add("cart-item");

        cartCard.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}">

            <div class="cart-details">

                <h3>${item.name}</h3>

                <p>${item.category}</p>

                <p>£${item.price.toFixed(2)}</p>

                <div class="quantity-controls">

                    <button
                        class="decrease"
                        data-id="${item.id}">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button
                        class="increase"
                        data-id="${item.id}">
                        +
                    </button>

                </div>

                <button
                    class="remove"
                    data-id="${item.id}">
                    Remove
                </button>

            </div>

        `;

        cartItems.appendChild(cartCard);

    });

    if(cartTotal){

        cartTotal.textContent =
        `£${total.toFixed(2)}`;

    }

}

// Init Page Load

updateCartCount();

displayProducts();

displayProductDetails();

displayCart();

// Contact Form Val

const contactForm =
document.getElementById("contact-form");

if(contactForm){

    contactForm.addEventListener("submit", function(event){

        event.preventDefault();

        const name =
        document.getElementById("name").value.trim();

        const email =
        document.getElementById("email").value.trim();

        const message =
        document.getElementById("message").value.trim();

        const formMessage =
        document.getElementById("form-message");

        // Check for empty fields

        if(name === "" || email === "" || message === ""){

            formMessage.textContent =
            "Please complete all fields.";

            formMessage.style.color = "#ef4444";

            return;

        }

        // Simple email validation

        const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailPattern.test(email)){

            formMessage.textContent =
            "Please enter a valid email address.";

            formMessage.style.color = "#ef4444";

            return;

        }

        formMessage.textContent =
        "Thank you! Your message has been sent successfully.";

        formMessage.style.color = "#00E5FF";

        contactForm.reset();

    });

}

// Website Init

document.addEventListener("DOMContentLoaded", () => {

    updateCartCount();

    displayProducts();

    displayProductDetails();

    displayCart();

});
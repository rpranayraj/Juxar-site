/* JUXAR website interactions. Product photographs are real Unsplash photographs. */

var productImages = [
    // Oversized Graphic Tee — black oversized graphic tee
    "https://images.unsplash.com/photo-1789110854055-fc924935fd09?auto=format&fit=crop&w=900&q=85",
    // Urban Core Hoodie — model wearing a black hoodie
    "https://images.unsplash.com/photo-1583195763986-0231686dcd43?auto=format&fit=crop&w=900&q=85",
    // Utility Cargo Pants — model in cargo-style trousers
    "https://images.unsplash.com/photo-1793450198413-498570bf5fd2?auto=format&fit=crop&w=900&q=85",
    // Street Symbol Tee — streetwear tee on models
    "https://images.unsplash.com/photo-1771919371651-04d6ec4c239a?auto=format&fit=crop&w=900&q=85",
    // Racing Track Jacket — model wearing a dark jacket
    "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85",
    // JUXAR Signature Cap — black baseball cap
    "https://images.unsplash.com/photo-1557225451-b03ada84e645?auto=format&fit=crop&w=900&q=85",
    // Monochrome Graphic Tee — oversized tee on a model
    "https://images.unsplash.com/photo-1780566759973-a130d48d2ead?auto=format&fit=crop&w=900&q=85",
    // Logo Pullover Hoodie — hoodie / sweatshirt fashion photo
    "https://images.unsplash.com/photo-1762914395034-67c2f8c73c59?auto=format&fit=crop&w=900&q=85",
    // Distressed Print Tee — streetwear model photograph
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
    // Relaxed Cargo Trousers — full outfit with relaxed trousers
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85",
    // JUXAR Utility Tote — black tote bag
    "https://images.unsplash.com/photo-1572196284554-4e321b0e7e0b?auto=format&fit=crop&w=900&q=85",
    // Steel Chain Necklace — silver chain on black background
    "https://images.unsplash.com/photo-1679973297784-dd2811b49334?auto=format&fit=crop&w=900&q=85",
    // Washed Black Oversized Tee — casual tee fashion photo
    "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=85",
    // Essential Heavyweight Hoodie — dark sweatshirt fashion photo
    "https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=900&q=85",
    // Wide-Leg Street Trousers — fashion model in wide-leg styling
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85",
    // Minimal Utility Overshirt — outerwear / overshirt fashion photo
    "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=85",
    // Everyday Layering Tee — simple tee fashion photo
    "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=85",
    // Core Street Hoodie — separate hoodie fashion photo
    "https://images.unsplash.com/photo-1764698072732-ea0230fc5d8e?auto=format&fit=crop&w=900&q=85"
];

var products = [
 {name:"Oversized Graphic Tee", category:"T-Shirts", price:1499, tag:"NEW", image:0},
 {name:"Urban Core Hoodie", category:"Hoodies", price:2499, tag:"BESTSELLER", image:1},
 {name:"Utility Cargo Pants", category:"Pants", price:1999, tag:"NEW", image:2},
 {name:"Street Symbol Tee", category:"T-Shirts", price:1499, tag:"", image:3},
 {name:"Racing Track Jacket", category:"Jackets", price:3499, tag:"LIMITED", image:4},
 {name:"JUXAR Signature Cap", category:"Accessories", price:999, tag:"", image:5},
 {name:"Monochrome Graphic Tee", category:"T-Shirts", price:1599, tag:"", image:6},
 {name:"Logo Pullover Hoodie", category:"Hoodies", price:2499, tag:"BESTSELLER", image:7},
 {name:"Distressed Print Tee", category:"T-Shirts", price:1699, tag:"NEW", image:8},
 {name:"Relaxed Cargo Trousers", category:"Pants", price:2199, tag:"", image:9},
 {name:"JUXAR Utility Tote", category:"Accessories", price:1099, tag:"", image:10},
 {name:"Steel Chain Necklace", category:"Accessories", price:1299, tag:"", image:11},
 {name:"Washed Black Oversized Tee", category:"T-Shirts", price:1399, tag:"NEW", image:12},
 {name:"Essential Heavyweight Hoodie", category:"Hoodies", price:2799, tag:"", image:13},
 {name:"Wide-Leg Street Trousers", category:"Pants", price:2299, tag:"NEW", image:14},
 {name:"Minimal Utility Overshirt", category:"Jackets", price:2999, tag:"", image:15},
 {name:"Everyday Layering Tee", category:"T-Shirts", price:1299, tag:"", image:16},
 {name:"Core Street Hoodie", category:"Hoodies", price:2599, tag:"", image:17}
];

var cartCount = 0;
var cartTotal = 0;
var productGrid = document.getElementById("product-grid");
var cartNumber = document.getElementById("cart-count");
var cartCountInline = document.getElementById("cart-count-inline");
var cartTotalText = document.getElementById("cart-total");
var searchBox = document.getElementById("product-search");
var filterButtons = document.querySelectorAll(".filter-button");
var activeCategory = "All";

function showProducts() {
    if (!productGrid) { return; }
    productGrid.textContent = "";
    var searchTerm = searchBox ? searchBox.value.toLowerCase() : "";
    for (var i = 0; i < products.length; i++) {
        var product = products[i];
        var matchesCategory = activeCategory === "All" || product.category === activeCategory;
        var matchesSearch = product.name.toLowerCase().indexOf(searchTerm) !== -1;
        if (matchesCategory && matchesSearch) {
            var card = document.createElement("article");
            card.className = "product-card";
            var image = document.createElement("img");
            image.className = "product-photo";
            image.src = productImages[product.image];
            image.alt = product.name + " on a fashion model";
            image.loading = "lazy";
            image.onerror = function () { this.alt = "Product photograph temporarily unavailable"; this.classList.add("image-error"); };
            var tag = document.createElement("span");
            tag.className = "product-tag";
            tag.textContent = product.tag;
            var name = document.createElement("h3");
            name.textContent = product.name;
            var category = document.createElement("p");
            category.className = "product-category";
            category.textContent = product.category;
            var price = document.createElement("p");
            price.className = "product-price";
            price.textContent = "₹" + product.price.toLocaleString("en-IN");
            var addButton = document.createElement("button");
            addButton.className = "add-button";
            addButton.textContent = "ADD TO BAG  +";
            addButton.setAttribute("data-index", i);
            addButton.addEventListener("click", addToCart);
            card.appendChild(image);
            if (product.tag !== "") { card.appendChild(tag); }
            card.appendChild(name);
            card.appendChild(category);
            card.appendChild(price);
            card.appendChild(addButton);
            productGrid.appendChild(card);
        }
    }
}

function addToCart() {
    var index = Number(this.getAttribute("data-index"));
    cartCount = cartCount + 1;
    cartTotal = cartTotal + products[index].price;
    if (cartNumber) { cartNumber.textContent = cartCount; }
    if (cartCountInline) { cartCountInline.textContent = cartCount; }
    if (cartTotalText) { cartTotalText.textContent = "₹" + cartTotal.toLocaleString("en-IN"); }
    var message = document.getElementById("cart-message");
    if (message) { message.textContent = products[index].name + " added to your demo bag."; }
}

if (searchBox) { searchBox.addEventListener("input", showProducts); }
for (var j = 0; j < filterButtons.length; j++) {
    filterButtons[j].addEventListener("click", function () {
        activeCategory = this.getAttribute("data-category");
        for (var k = 0; k < filterButtons.length; k++) { filterButtons[k].classList.remove("active"); }
        this.classList.add("active");
        showProducts();
    });
}

var menuButton = document.getElementById("menu-button");
var mainNav = document.getElementById("main-nav");
if (menuButton && mainNav) {
    menuButton.addEventListener("click", function () { mainNav.classList.toggle("nav-open"); });
}

var year = document.getElementById("year");
if (year) { year.textContent = new Date().getFullYear(); }
showProducts();

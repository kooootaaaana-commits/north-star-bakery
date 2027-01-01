// Load saved favorites from localStorage
function loadFavorites() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("bakeryFavorites")
        );
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}

// Save favorites to localStorage
function saveFavorites() {
    localStorage.setItem(
        "bakeryFavorites",
        JSON.stringify(favorites)
    );
}

// Get product information
const productItems = document.querySelectorAll(".product-list li");

const products = Array.from(productItems).map(function(item) {
    return item.textContent.trim();
});

let favorites = loadFavorites();

// Add or remove a favorite product
function toggleFavorite(product) {
    if (favorites.includes(product)) {
        favorites = favorites.filter(function(item) {
            return item !== product;
        });
    } else {
        favorites.push(product);
    }

    saveFavorites();
    displayFavorites();
}

// Update the favorites list and buttons
function displayFavorites() {
    const list = document.getElementById("favorites-list");
    const count = document.getElementById("favorite-count");

    list.innerHTML = "";

    favorites.forEach(function(product) {
        const item = document.createElement("li");
        item.textContent = product;
        list.appendChild(item);
    });

    count.textContent = favorites.length + " items saved";

    productItems.forEach(function(item, index) {
        const button = item.querySelector("button");

        if (favorites.includes(products[index])) {
            button.textContent = "Remove from Favorites";
        } else {
            button.textContent = "Add to Favorites";
        }
    });
}

// Create favorite buttons
function initializeProducts() {
    productItems.forEach(function(item, index) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "favorite-button";
        button.textContent = "Add to Favorites";

        button.addEventListener("click", function() {
            toggleFavorite(products[index]);
        });

        item.appendChild(button);
    });

    displayFavorites();
}

// Initialize the Products page
if (productItems.length > 0) {
    initializeProducts();
}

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

// Display an error message near the relevant field
function showError(field, message) {
    const error = document.getElementById(field + "-error");
    const inputs = document.querySelectorAll('[name="' + field + '"]');

    error.textContent = message;

    inputs.forEach(function(input) {
        input.setAttribute("aria-invalid", message ? "true" : "false");
    });
}

// Validate the contact form
function validateForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const date = document.getElementById("date").value;
    const inquiry = document.querySelector('input[name="inquiry"]:checked');

    let isValid = true;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Required name check
    if (name === "") {
        showError("name", "Please enter your name.");
        isValid = false;
    } else {
        showError("name", "");
    }

    // Email format check
    if (!emailPattern.test(email)) {
        showError("email", "Please enter a valid email address.");
        isValid = false;
    } else {
        showError("email", "");
    }

    // Required pickup date check
    if (date === "") {
        showError("date", "Please select a pickup date.");
        isValid = false;
    } else {
        showError("date", "");
    }

    // Required inquiry type check
    if (!inquiry) {
        showError("inquiry", "Please select an inquiry type.");
        isValid = false;
    } else {
        showError("inquiry", "");
    }

    return isValid;
}

// Automatically fill product details with saved favorites
function fillFavoriteProducts() {
    const details = document.getElementById("details");
    const note = document.getElementById("favorites-note");

    if (favorites.length > 0 && details.value.trim() === "") {
        details.value = favorites.join("\n");
        note.textContent =
            "Your saved favorites have been added to this field.";
    }
}

// Save and restore the user's inquiry type
function rememberInquiryType() {
    const options = document.querySelectorAll('input[name="inquiry"]');

    const savedInquiry = localStorage.getItem("bakeryInquiryType");

    options.forEach(function(option) {
        if (option.value === savedInquiry) {
            option.checked = true;
        }

        option.addEventListener("change", function() {
            localStorage.setItem("bakeryInquiryType", option.value);
        });
    });
}

// Initialize the Contact page
function initializeContact() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");

    fillFavoriteProducts();
    rememberInquiryType();

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        if (validateForm()) {
            status.textContent =
                "All fields are valid. This demonstration does not send your information.";
            status.className = "success-message";
        } else {
            status.textContent =
                "Please correct the errors before continuing.";
            status.className = "field-error";

            const firstInvalid = form.querySelector('[aria-invalid="true"]');

            if (firstInvalid) {
                firstInvalid.focus();
            }
        }
    });
}

// Initialize the Products page
if (productItems.length > 0) {
    initializeProducts();
}

// Initialize the Contact page
if (document.getElementById("contact-form")) {
    initializeContact();
}

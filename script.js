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

// Run the Contact page functions
if (document.getElementById("contact-form")) {
    initializeContact();
}

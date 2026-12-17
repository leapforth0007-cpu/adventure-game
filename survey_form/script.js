// Letters to 2050 - Time Capsule Survey
// Author: Jaskeerat Singh

// Check if a field is empty
function isNotEmpty(value) {
    return value.trim() !== "";
}

// Validate email address
function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

// Validate contribution code
function isValidCode(code) {
    const pattern = /^TC-\d{4}$/;
    return pattern.test(code);
}

// Check if an option is selected
function hasCheckedOption(name) {
    const selected = document.querySelector(
        `input[name="${name}"]:checked`
    );

    return selected !== null;
}

// Validate dropdown selection
function isSelected(value) {
    return value !== "";
}

// Validate number of contributions
function isValidQuantity(quantity) {
    const number = Number(quantity);

    return Number.isInteger(number) &&
        number >= 1 && number <= 10;
}

// Display an error message
function showError(fieldName, message) {
    const errorField = document.getElementById(
        fieldName + "Error"
    );

    errorField.textContent = message;
    errorField.classList.add("error-visible");
}

// Clear previous error messages
function clearErrors() {
    const errors = document.querySelectorAll(".error-message");

    errors.forEach(function (error) {
        error.textContent = "";
        error.classList.remove("error-visible");
    });
}
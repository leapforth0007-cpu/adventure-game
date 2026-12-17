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

// Validate the survey form
function validateForm() {
    clearErrors();

    let valid = true;

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const location = document.getElementById("location").value;
    const code = document.getElementById("contributionCode").value.trim();
    const quantity = document.getElementById("quantity").value;
    const message = document.getElementById("message").value.trim();

    if (!isNotEmpty(fullName)) {
        showError("fullName", "Please enter your full name.");
        valid = false;
    }

    if (!isValidEmail(email)) {
        showError("email", "Please enter a valid email address.");
        valid = false;
    }

    if (!hasCheckedOption("theme")) {
        showError("theme", "Please select a time capsule theme.");
        valid = false;
    }

    if (!hasCheckedOption("items")) {
        showError("items", "Please select at least one item.");
        valid = false;
    }

    if (!isSelected(location)) {
        showError("location", "Please select a burial location.");
        valid = false;
    }

    if (!isValidCode(code)) {
        showError("contributionCode", "Use the format TC-1234.");
        valid = false;
    }

    if (!isValidQuantity(quantity)) {
        showError("quantity", "Enter a whole number from 1 to 10.");
        valid = false;
    }

    if (!isNotEmpty(message)) {
        showError("message", "Please write a message for 2050.");
        valid = false;
    }

    return valid;
}

// Add a contribution to the table
function addContribution(values) {
    const tableBody = document.getElementById("capsuleResults");
    const row = document.createElement("tr");

    values.forEach(function (value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    tableBody.appendChild(row);
}

// Handle form submission
const form = document.getElementById("capsuleForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (validateForm()) {
        const fullName = document.getElementById("fullName").value;
        const email = document.getElementById("email").value;
        const theme = document.querySelector(
            'input[name="theme"]:checked'
        ).value;

        const selectedItems = document.querySelectorAll(
            'input[name="items"]:checked'
        );

        const items = [];

        selectedItems.forEach(function (item) {
            items.push(item.value);
        });

        const location = document.getElementById("location").value;
        const code = document.getElementById("contributionCode").value;
        const quantity = document.getElementById("quantity").value;
        const message = document.getElementById("message").value;

        addContribution([
            fullName,
            email,
            theme,
            items.join(", "),
            location,
            code,
            quantity,
            message
        ]);

        form.reset();
    }
});
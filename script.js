
// EVENTRA - JavaScript

// Select all service buttons
const serviceButtons = document.querySelectorAll(".book-btn");

// Select booking form
const bookingSection = document.getElementById("booking");

const selectedService = document.getElementById("selectedService");

// When a customer clicks Book Now
serviceButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const serviceName = button.dataset.service;

        selectedService.value = serviceName;

        bookingSection.style.display = "block";

        bookingSection.scrollIntoView({
            behavior: "smooth"
        });

    });

});

// Handle booking form submission
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const customerName =
        document.getElementById("customerName").value;

    alert(
        "Thank you, " + customerName +
        "! Your " + selectedService.value +
        " booking request has been received."
    );

    bookingForm.reset();

    bookingSection.style.display = "none";

});

document.addEventListener('DOMContentLoaded', function() {
    var hamburger = document.querySelector('.hamburger');
    var navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            var isActive = navMenu.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', isActive.toString());
        });
    }

    // Get form and input field
    var form = document.getElementById('contact-form');
    var nameInput = document.getElementById('name3');

    // Form submit event
    form.addEventListener('submit', function (event) {

        // Stop automatic form submit
        event.preventDefault();

        // Check if name is empty
        if (nameInput.value.trim() == "") {

            // If empty
            alert("Name is required");

        } else {

            // If not empty
            alert("Form submitted successfully");

            // Submit form
            form.submit();
        }

    });

});
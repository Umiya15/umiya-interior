
// Umiya Interior Website

// Welcome Message
console.log("Welcome to Umiya Interior!");

// Navigation Menu
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log("You clicked: " + link.textContent);

    });

});

// WhatsApp Button
const whatsappButton = document.querySelector(".contact .btn");

whatsappButton.addEventListener("click", function() {

    console.log("Opening Umiya Interior WhatsApp");

});


function showResidentialProjects() {
    const gallery = document.getElementById("residential-gallery");

    gallery.classList.add("active");

    gallery.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function showKitchenProjects() {
    const gallery = document.getElementById("kitchen-gallery");

    gallery.classList.add("active");

    gallery.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
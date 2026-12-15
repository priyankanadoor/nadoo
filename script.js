
// Welcome message when the website loads
window.addEventListener("load", function () {
    console.log("Welcome to Priyanka's Portfolio Website!");
});

// Automatically update footer year
const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML = `
        <p>&copy; ${new Date().getFullYear()}
        Priyanka | Personal Portfolio</p>
    `;
}

// Navigation click message
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("Opening " + link.textContent + " page");
    });
});

// Contact Form Functionality
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        alert(
            "Thank you, " + name +
            "! Your message has been received in this demo."
        );

        console.log("Name: " + name);
        console.log("Email: " + email);
        console.log("Message: " + message);

        contactForm.reset();
    });
}

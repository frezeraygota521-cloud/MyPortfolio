
// =====================================
// EMAILJS INITIALIZATION
// =====================================

emailjs.init({
    publicKey: "n2jlKo5prjja9w4hC"
});


// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(
    ".about, .skills, .projects, .education, .contact"
);

const revealObserver = new IntersectionObserver(
    function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});


// =====================================
// MOBILE HAMBURGER MENU
// =====================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");
        menuToggle.classList.toggle("active");
    });

    // Close menu after clicking a navigation link

    const navigationLinks = navLinks.querySelectorAll("a");

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");
        });
    });
}


// =====================================
// CONTACT POPUP ELEMENTS
// =====================================

const contactModal = document.getElementById("contactModal");
const closeContact = document.getElementById("closeContact");
const contactButtons = document.querySelectorAll(".contact-btn");

const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");


// =====================================
// OPEN CONTACT POPUP
// =====================================

function openContactPopup() {

    if (!contactModal) return;

    // Hide previous success message
    if (successMessage) {
        successMessage.classList.remove("show");
    }

    contactModal.classList.add("show");
}


// =====================================
// CLOSE CONTACT POPUP
// =====================================

function closeContactPopup() {

    if (!contactModal) return;

    contactModal.classList.remove("show");
}


// =====================================
// CONTACT BUTTON CLICK
// =====================================

contactButtons.forEach(function (button) {

    button.addEventListener("click", function (event) {
        event.preventDefault();
        openContactPopup();
    });

});


// =====================================
// CLOSE BUTTON CLICK
// =====================================

if (closeContact) {

    closeContact.addEventListener("click", function () {
        closeContactPopup();
    });

}


// =====================================
// CLOSE POPUP WHEN CLICKING OUTSIDE
// =====================================

if (contactModal) {

    contactModal.addEventListener("click", function (event) {

        if (event.target === contactModal) {
            closeContactPopup();
        }

    });

}


// =====================================
// CLOSE POPUP USING ESCAPE KEY
// =====================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && contactModal) {
        closeContactPopup();
    }

});


// =====================================
// SEND CONTACT MESSAGE WITH EMAILJS
// =====================================

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const visitorName = document.getElementById("visitorName");
        const visitorEmail = document.getElementById("visitorEmail");
        const visitorMessage = document.getElementById("visitorMessage");

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        if (!visitorName || !visitorEmail || !visitorMessage) {
            alert("Please check your contact form fields.");
            return;
        }

        const name = visitorName.value.trim();
        const email = visitorEmail.value.trim();
        const message = visitorMessage.value.trim();

        if (!name || !email || !message) {
            alert("Please fill in all fields.");
            return;
        }

        // Disable button while sending
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        // EmailJS template information
        const templateParams = {
            name: name,
            email: email,
            time: new Date().toLocaleString(),
            message: message,
            reply_to: email
        };

        emailjs.send(
            "service_predghi",
            "template_41hscow",
            templateParams
        )

        .then(function () {

            // Show success message
            if (successMessage) {
                successMessage.classList.add("show");
            }

            // Clear form fields
            contactForm.reset();

        })

        .catch(function (error) {

            console.error("EmailJS Error:", error);

            alert(
                "Sorry, your message could not be sent. Please try again."
            );

        })

        .finally(function () {

            // Enable button again
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Send Message";
            }

        });

    });

}

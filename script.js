
// CampusConnect Registration Form Validation

const registrationForm = document.getElementById("registrationForm");

if (registrationForm) {

    registrationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const studentId = document.getElementById("studentId").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const course = document.getElementById("course").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const message = document.getElementById("registrationMessage");

        if (!fullName || !studentId || !email || !phone || !course) {
            message.style.color = "red";
            message.textContent = "Please complete all required fields.";
            return;
        }

        if (password.length < 8) {
            message.style.color = "red";
            message.textContent = "Password must contain at least 8 characters.";
            return;
        }

        if (password !== confirmPassword) {
            message.style.color = "red";
            message.textContent = "Passwords do not match. Please try again.";
            return;
        }

        message.style.color = "green";
        message.textContent = "Registration completed successfully! Welcome to CampusConnect.";

        registrationForm.reset();
    });

    registrationForm.addEventListener("reset", function() {
        document.getElementById("registrationMessage").textContent = "";
    });
}


// CampusConnect Contact Form Validation

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const response = document.getElementById("contactMessage");

        if (!name || !email || !subject || !message) {
            response.style.color = "red";
            response.textContent = "Please fill in all fields.";
            return;
        }

        response.style.color = "green";
        response.textContent = "Thank you! Your message has been submitted successfully.";

        contactForm.reset();
    });

}

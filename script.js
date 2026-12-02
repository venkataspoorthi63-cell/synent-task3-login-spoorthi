const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!email.value.trim() || !password.value) {
        message.style.color = "#ff6b6b";
        message.textContent = "Please fill all fields!";
        return;
    }

    if (!email.checkValidity()) {
        message.style.color = "#ff6b6b";
        message.textContent = "Please enter a valid email!";
        return;
    }

    if (password.value.length < 6) {
        message.style.color = "#ff6b6b";
        message.textContent = "Password must be at least 6 characters!";
        return;
    }

    message.style.color = "#86efac";
    message.textContent = "Login form validated successfully!";

});

document.getElementById("forgotLink").addEventListener("click", function(event) {
    event.preventDefault();

    const userEmail = email.value.trim();

    if (!userEmail) {
        message.style.color = "#ff6b6b";
        message.textContent = "Please enter your email first!";
        email.focus();
        return;
    }

    message.style.color = "#c084fc";
    message.textContent = "Password reset requires a connected email service.";
});

document.getElementById("signupLink").addEventListener("click", function(event) {
    event.preventDefault();

    message.style.color = "#c084fc";
    message.textContent = "Sign Up page is not created yet!";
});

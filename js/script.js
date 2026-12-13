// Show / Hide password buttons
document.querySelectorAll(".toggle-password").forEach(function (button) {
    button.addEventListener("click", function () {
        var input = document.getElementById(button.dataset.target);
        var show = input.type === "password";
        input.type = show ? "text" : "password";
        button.textContent = show ? "Hide" : "Show";
    });
});

// Demo login
var loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Welcome to Foodora! Real login requires backend authentication.");
        window.location.href = "index.html";
    });
}

// Demo register
var signupForm = document.getElementById("signupForm");
if (signupForm) {
    var password = document.getElementById("signupPassword");
    var confirmation = document.getElementById("signupPasswordConfirm");

    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        if (password.value !== confirmation.value) {
            confirmation.setCustomValidity("Passwords do not match.");
            confirmation.reportValidity();
            return;
        }

        confirmation.setCustomValidity("");
        alert("Your account form is ready! Saving accounts requires backend authentication.");
        window.location.href = "login.html";
    });

    confirmation.addEventListener("input", function () {
        confirmation.setCustomValidity("");
    });
}
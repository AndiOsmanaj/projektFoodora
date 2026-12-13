// Show / Hide password buttons
document.querySelectorAll(".toggle-password").forEach(function (button) {
    button.addEventListener("click", function () {
        var input = document.getElementById(button.dataset.target);
        var show = input.type === "password";
        input.type = show ? "text" : "password";
        button.textContent = show ? "Hide" : "Show";
    });
});

// Check that the two passwords match (Register page)
var signupForm = document.getElementById("signupForm");
if (signupForm) {
    var password = document.getElementById("signupPassword");
    var confirmation = document.getElementById("signupPasswordConfirm");

    signupForm.addEventListener("submit", function (e) {
        if (password.value !== confirmation.value) {
            e.preventDefault();
            confirmation.setCustomValidity("Passwords do not match.");
            confirmation.reportValidity();
        } else {
            confirmation.setCustomValidity("");
        }
    });

    confirmation.addEventListener("input", function () {
        confirmation.setCustomValidity("");
    });
}
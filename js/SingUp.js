document.getElementById('signup-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const fullname = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirm-password').value.trim();

    if (!fullname || !email || !username || !password || !confirmPassword) {
        window.alert("All fields are required. Please fill them out.");
        return;
    }

    if (password !== confirmPassword) {
        window.alert("Passwords do not match. Please check and try again.");
        return;
    }

    window.alert("Sign Up Successful!");
});

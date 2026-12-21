const loginForm = document.getElementById("login-form") as HTMLFormElement;
const loginEmail = document.getElementById("login-email") as HTMLInputElement;
const loginEmailError = document.getElementById("login-email-error") as HTMLElement;
const loginPassword = document.getElementById("login-password") as HTMLInputElement;
const loginPasswordError = document.getElementById("login-password-error") as HTMLElement;

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    loginEmailError.textContent = "";
    loginPasswordError.textContent = "";

    let isValid = true;

    if (loginEmail.value === "") {
        loginEmailError.textContent = "Please enter your email";
        isValid = false;
    } else if (!EMAIL_PATTERN.test(loginEmail.value)) {
        loginEmailError.textContent = "Please enter a valid email, e.g. name@mail.com";
        isValid = false;
    }

    if (loginPassword.value === "") {
        loginPasswordError.textContent = "Please enter your password";
        isValid = false;
    }

    if (isValid) {
        window.location.href = "home.html";
    }
});

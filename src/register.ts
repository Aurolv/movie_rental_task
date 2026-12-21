const registerForm = document.getElementById("register-form") as HTMLFormElement;
const regName = document.getElementById("reg-name") as HTMLInputElement;
const regNameError = document.getElementById("reg-name-error") as HTMLElement;
const regSurname = document.getElementById("reg-surname") as HTMLInputElement;
const regSurnameError = document.getElementById("reg-surname-error") as HTMLElement;
const regEmail = document.getElementById("reg-email") as HTMLInputElement;
const regEmailError = document.getElementById("reg-email-error") as HTMLElement;
const regEmailAgain = document.getElementById("reg-email-again") as HTMLInputElement;
const regEmailAgainError = document.getElementById("reg-email-again-error") as HTMLElement;
const regPassword = document.getElementById("reg-password") as HTMLInputElement;
const regPasswordError = document.getElementById("reg-password-error") as HTMLElement;
const regPasswordAgain = document.getElementById("reg-password-again") as HTMLInputElement;
const regPasswordAgainError = document.getElementById("reg-password-again-error") as HTMLElement;

registerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    regNameError.textContent = "";
    regSurnameError.textContent = "";
    regEmailError.textContent = "";
    regEmailAgainError.textContent = "";
    regPasswordError.textContent = "";
    regPasswordAgainError.textContent = "";

    const name = regName.value.trim();
    const surname = regSurname.value.trim();
    let isValid = true;

    if (name === "") {
        regNameError.textContent = "Please enter your name";
        isValid = false;
    } else if (!NAME_PATTERN.test(name)) {
        regNameError.textContent = "Name should contain two or more letters";
        isValid = false;
    }

    if (surname !== "" && !NAME_PATTERN.test(surname)) {
        regSurnameError.textContent = "Surname should contain two or more letters";
        isValid = false;
    }

    if (regEmail.value === "") {
        regEmailError.textContent = "Please enter your email";
        isValid = false;
    } else if (!EMAIL_PATTERN.test(regEmail.value)) {
        regEmailError.textContent = "Please enter a valid email, e.g. name@mail.com";
        isValid = false;
    } else if (users.find((user) => user.email === regEmail.value)) {
        regEmailError.textContent = "This email is already registered";
        isValid = false;
    }

    if (regEmailAgain.value === "") {
        regEmailAgainError.textContent = "Please enter your email again";
        isValid = false;
    } else if (regEmailAgain.value !== regEmail.value) {
        regEmailAgainError.textContent = "Emails do not match";
        isValid = false;
    }

    if (regPassword.value === "") {
        regPasswordError.textContent = "Please enter your password";
        isValid = false;
    } else if (regPassword.value.length < MIN_PASSWORD_LENGTH) {
        regPasswordError.textContent = "Password should be 8 or more symbols long";
        isValid = false;
    }

    if (regPasswordAgain.value === "") {
        regPasswordAgainError.textContent = "Please enter your password again";
        isValid = false;
    } else if (regPasswordAgain.value !== regPassword.value) {
        regPasswordAgainError.textContent = "Passwords do not match";
        isValid = false;
    }

    if (isValid) {
        const newUser: User = { name, surname, email: regEmail.value, password: regPassword.value, yourMovies: [] };

        users.push(newUser);
        saveUsers();
        saveCurrentUser(newUser);
        window.location.href = "home.html";
    }
});

const user = {
    name: "John",
    surname: "Newman",
    email: "john.newman@mail.com",
};

const profileName = document.getElementById("profile-name") as HTMLElement;
const profileSurname = document.getElementById("profile-surname") as HTMLElement;
const profileEmail = document.getElementById("profile-email") as HTMLElement;
const resetEmailButton = document.getElementById("reset-email") as HTMLButtonElement;

profileName.textContent = user.name;
profileSurname.textContent = user.surname;
profileEmail.textContent = user.email;

resetEmailButton.addEventListener("click", () => {
    const input = prompt("Enter your new email");

    if (input === null) {
        return;
    }

    const newEmail = input.trim();

    if (!EMAIL_PATTERN.test(newEmail)) {
        alert("Please enter a valid email, e.g. name@mail.com");
        return;
    }

    user.email = newEmail;
    profileEmail.textContent = user.email;
});

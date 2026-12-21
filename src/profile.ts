const profileName = document.getElementById("profile-name") as HTMLElement;
const profileSurname = document.getElementById("profile-surname") as HTMLElement;
const profileEmail = document.getElementById("profile-email") as HTMLElement;
const resetEmailButton = document.getElementById("reset-email") as HTMLButtonElement;

if (currentUser) {
    profileName.textContent = currentUser.name;
    profileSurname.textContent = currentUser.surname;
    profileEmail.textContent = currentUser.email;
}

resetEmailButton.addEventListener("click", () => {
    const input = prompt("Enter your new email");

    if (input === null || !currentUser) {
        return;
    }

    const newEmail = input.trim();

    if (!EMAIL_PATTERN.test(newEmail)) {
        alert("Please enter a valid email, e.g. name@mail.com");
        return;
    }

    if (users.find((user) => user.email === newEmail)) {
        alert("This email is already registered");
        return;
    }

    currentUser.email = newEmail;
    saveUsers();
    saveCurrentUser(currentUser);
    profileEmail.textContent = newEmail;
});

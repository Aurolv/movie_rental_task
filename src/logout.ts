const logoutButton = document.getElementById("logout") as HTMLButtonElement;

logoutButton.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
});

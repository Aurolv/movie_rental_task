interface User {
    name: string;
    surname: string;
    email: string;
    password: string;
    yourMovies: Movie[];
}

const users: User[] = JSON.parse(localStorage.getItem("users") ?? "[]");
const currentUserEmail: string | undefined = JSON.parse(localStorage.getItem("currentUser") ?? "null")?.email;
const currentUser = users.find((user) => user.email === currentUserEmail);

function saveUsers(): void {
    localStorage.setItem("users", JSON.stringify(users));
}

function saveCurrentUser(user: User): void {
    localStorage.setItem("currentUser", JSON.stringify(user));
}

window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
        window.location.reload();
    }
});

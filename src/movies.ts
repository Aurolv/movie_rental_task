interface Movie {
    name: string;
    genre: string;
    price: number;
    stock: number;
    hours: number;
}

const movies: Movie[] = [
    { name: "Batman", genre: "Action", price: 4.55, stock: 3, hours: 12 },
    { name: "Inception", genre: "Sci-Fi", price: 3.99, stock: 2, hours: 12 },
    { name: "Titanic", genre: "Drama", price: 2.99, stock: 1, hours: 12 },
    { name: "Shrek", genre: "Animation", price: 2.49, stock: 5, hours: 12 },
    { name: "The Godfather", genre: "Crime", price: 3.49, stock: 0, hours: 12 },
    { name: "Interstellar", genre: "Sci-Fi", price: 4.25, stock: 4, hours: 12 },
    { name: "Gladiator", genre: "Action", price: 3.75, stock: 1, hours: 12 },
    { name: "The Shining", genre: "Horror", price: 3.29, stock: 0, hours: 12 },
];

const MIN_HOURS = 12;
const MAX_HOURS = 168;
const STEP_HOURS = 12;

const yourMovies: Movie[] = JSON.parse(localStorage.getItem("yourMovies") ?? "[]");

function saveYourMovies(): void {
    localStorage.setItem("yourMovies", JSON.stringify(yourMovies));
}

for (const rented of yourMovies) {
    const movie = movies.find((movie) => movie.name === rented.name);

    if (movie) {
        movie.stock--;
    }
}

window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
        window.location.reload();
    }
});

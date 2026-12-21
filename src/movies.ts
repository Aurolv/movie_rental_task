interface Movie {
    name: string;
    genre: string;
    price: number;
    stock: number;
}

const movies: Movie[] = [
    { name: "Batman", genre: "Action", price: 4.55, stock: 3 },
    { name: "Inception", genre: "Sci-Fi", price: 3.99, stock: 2 },
    { name: "Titanic", genre: "Drama", price: 2.99, stock: 1 },
    { name: "Shrek", genre: "Animation", price: 2.49, stock: 5 },
    { name: "The Godfather", genre: "Crime", price: 3.49, stock: 0 },
    { name: "Interstellar", genre: "Sci-Fi", price: 4.25, stock: 4 },
    { name: "Gladiator", genre: "Action", price: 3.75, stock: 1 },
    { name: "The Shining", genre: "Horror", price: 3.29, stock: 0 },
];

const yourMovies: Movie[] = [];

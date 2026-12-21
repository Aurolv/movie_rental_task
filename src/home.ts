const movieList = document.getElementById("movie-list") as HTMLElement;

function rentMovie(movie: Movie): void {
    if (movie.stock === 0) {
        return;
    }

    yourMovies.push({ ...movie });
    saveYourMovies();
    movie.stock--;
    renderMovies();
}

function renderMovies(): void {
    movieList.innerHTML = "";

    for (const movie of movies) {
        const inStock = movie.stock > 0;
        const row = document.createElement("tr");

        row.className = "movies-table__row";
        row.innerHTML = `
            <td class="movies-table__cell">${movie.name}</td>
            <td class="movies-table__cell">${movie.genre}</td>
            <td class="movies-table__cell">${movie.price.toFixed(2)}$</td>
            <td class="movies-table__cell movies-table__cell--center">
                <img class="stock-icon" src="media/${inStock ? "check_green" : "cross_red"}.png" alt="${inStock ? "In stock" : "Out of stock"}">
            </td>
            <td class="movies-table__action">
                <button class="button movies-table__button" type="button">Rent</button>
            </td>
        `;

        const rentButton = row.querySelector("button") as HTMLButtonElement;
        rentButton.disabled = !inStock;
        rentButton.addEventListener("click", () => rentMovie(movie));

        movieList.append(row);
    }
}

renderMovies();

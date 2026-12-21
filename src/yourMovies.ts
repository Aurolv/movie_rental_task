const yourMovieList = document.getElementById("your-movie-list") as HTMLElement;

function changeHours(movie: Movie, change: number): void {
    const hours = movie.hours + change;

    if (hours < MIN_HOURS || hours > MAX_HOURS) {
        return;
    }

    movie.hours = hours;
    saveYourMovies();
    renderYourMovies();
}

function removeMovie(movie: Movie): void {
    yourMovies.splice(yourMovies.indexOf(movie), 1);
    saveYourMovies();
    renderYourMovies();
}

function renderYourMovies(): void {
    yourMovieList.innerHTML = "";

    for (const movie of yourMovies) {
        const totalPrice = movie.price * (movie.hours / STEP_HOURS);
        const row = document.createElement("tr");

        row.className = "movies-table__row";
        row.innerHTML = `
            <td class="movies-table__cell">${movie.name}</td>
            <td class="movies-table__cell">${movie.genre}</td>
            <td class="movies-table__cell">
                <div class="time-stepper">
                    <button class="time-stepper__button" type="button" aria-label="Decrease time">&lt;</button>
                    <span class="time-stepper__value">${movie.hours}h</span>
                    <button class="time-stepper__button" type="button" aria-label="Increase time">&gt;</button>
                </div>
            </td>
            <td class="movies-table__cell">${totalPrice.toFixed(2)}$</td>
            <td class="movies-table__action">
                <button class="button button--red movies-table__button" type="button">Remove</button>
            </td>
        `;

        const [decreaseButton, increaseButton, removeButton] = row.querySelectorAll("button");
        decreaseButton.disabled = movie.hours === MIN_HOURS;
        increaseButton.disabled = movie.hours === MAX_HOURS;
        decreaseButton.addEventListener("click", () => changeHours(movie, -STEP_HOURS));
        increaseButton.addEventListener("click", () => changeHours(movie, STEP_HOURS));
        removeButton.addEventListener("click", () => removeMovie(movie));

        yourMovieList.append(row);
    }
}

renderYourMovies();

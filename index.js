const submitButton = document.getElementById('subm-btn');
const filmNameInput = document.getElementById('input');
const ratingInput = document.getElementById('range');
const ratingValue = document.getElementById('rating-value');
const filmList = document.getElementById('film-list');
const saveStatus = document.getElementById('save-status');

if (
    submitButton instanceof HTMLButtonElement &&
    filmNameInput instanceof HTMLInputElement &&
    ratingInput instanceof HTMLInputElement &&
    ratingValue instanceof HTMLOutputElement &&
    filmList instanceof HTMLUListElement &&
    saveStatus instanceof HTMLElement
) {
    const storageKey = 'films';
    let films = [];

    ratingValue.value = ratingInput.value;
    ratingInput.addEventListener('input', () => {
        ratingValue.value = ratingInput.value;
    });

    function showFilms() {
        filmList.replaceChildren();

        films.forEach((film) => {
            const item = document.createElement('li');
            item.textContent = `${film.name} - ${film.rating}/5`;
            filmList.appendChild(item);
        });
    }

    try {
        const savedFilms = localStorage.getItem(storageKey);
        if (savedFilms !== null) {
            const parsedFilms = JSON.parse(savedFilms);
            if (
                !Array.isArray(parsedFilms) ||
                !parsedFilms.every(
                    (film) =>
                        film !== null &&
                        typeof film === 'object' &&
                        typeof film.name === 'string' &&
                        typeof film.rating === 'number' &&
                        Number.isFinite(film.rating) &&
                        film.rating >= 0 &&
                        film.rating <= 5
                )
            ) {
                throw new Error('Saved film data has an invalid format.');
            }
            films = parsedFilms;
        }
        showFilms();
    } catch (error) {
        saveStatus.textContent = 'Could not load saved films. Check browser storage.';
        console.error('Could not load saved films from localStorage.', error);
        submitButton.disabled = true;
    }

    submitButton.addEventListener('click', () => {
        const name = filmNameInput.value.trim();
        if (!name) {
            saveStatus.textContent = 'Enter a film name before saving.';
            return;
        }

        const updatedFilms = [
            ...films,
            { name, rating: Number(ratingInput.value) },
        ];

        try {
            localStorage.setItem(storageKey, JSON.stringify(updatedFilms));
            films = updatedFilms;
            showFilms();
            filmNameInput.value = '';
            saveStatus.textContent = 'Film saved.';
        } catch (error) {
            saveStatus.textContent = 'Could not save the film. Check browser storage.';
            console.error('Could not save films to localStorage.', error);
        }
    });
}

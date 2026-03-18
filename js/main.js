/**
 * Movie Search — веб-сервис поиска фильмов
 * Использует OMDb API (https://www.omdbapi.com/)
 *
 * Автор: Недзельский Сергей Васильевич, группа ТКБО-05-23
 */

// ===========================
// API-ключ OMDb
// Получите свой бесплатный ключ на https://www.omdbapi.com/apikey.aspx
// и замените значение ниже
// ===========================
const API_KEY = '15a2af2c';
const API_URL = 'https://www.omdbapi.com/';

// ===========================
// DOM-элементы
// ===========================
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const moviesGrid = document.getElementById('movies-grid');
const preloader = document.getElementById('preloader');
const errorMessage = document.getElementById('error-message');
const errorText = errorMessage.querySelector('.error-text');
const typeFilters = document.querySelectorAll('input[name="type-filter"]');

// Последний поисковый запрос (для повторного поиска при смене фильтра)
let lastQuery = '';

// ===========================
// Инициализация при загрузке страницы
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    // Запрос по умолчанию — показываем популярные фильмы
    searchInput.value = 'matrix';
    lastQuery = 'matrix';
    searchMovies('matrix');

    // Обработчик кнопки поиска
    searchBtn.addEventListener('click', handleSearch);

    // Обработчик нажатия Enter в поле ввода
    searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            handleSearch();
        }
    });

    // Обработчики смены фильтра типа
    typeFilters.forEach((radio) => {
        radio.addEventListener('change', () => {
            // При смене фильтра повторяем последний запрос
            if (lastQuery) {
                searchMovies(lastQuery);
            }
        });
    });
});

/**
 * Обработка нажатия на кнопку поиска
 */
function handleSearch() {
    const query = searchInput.value.trim();

    if (!query) {
        // Показываем уведомление, если запрос пуст
        M.toast({ html: 'Введите название фильма для поиска', classes: 'rounded' });
        return;
    }

    lastQuery = query;
    searchMovies(query);
}

/**
 * Получение текущего выбранного типа фильтра
 * @returns {string} — значение фильтра ("", "movie", "series")
 */
function getSelectedType() {
    const checked = document.querySelector('input[name="type-filter"]:checked');
    return checked ? checked.value : '';
}

/**
 * Выполняет запрос к OMDb API и отображает результаты
 * @param {string} query — поисковый запрос
 */
async function searchMovies(query) {
    // Показываем прелоадер, скрываем ошибку и очищаем карточки
    showPreloader();
    hideError();
    clearMovies();

    // Формируем URL запроса
    const type = getSelectedType();
    let url = `${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}`;

    // Добавляем фильтр типа, если выбран конкретный
    if (type) {
        url += `&type=${type}`;
    }

    try {
        const response = await fetch(url);

        // Проверяем HTTP-статус ответа
        if (!response.ok) {
            throw new Error(`Ошибка сервера: ${response.status}`);
        }

        const data = await response.json();

        // Скрываем прелоадер
        hidePreloader();

        // OMDb возвращает Response: "False" при ошибке
        if (data.Response === 'False') {
            showError(data.Error === 'Movie not found!'
                ? 'Ничего не найдено. Попробуйте другой запрос.'
                : data.Error
            );
            return;
        }

        // Отрисовываем карточки фильмов
        renderMovies(data.Search);

    } catch (error) {
        hidePreloader();

        // Проверяем, является ли ошибка проблемой с API ключом
        if (API_KEY === 'YOUR_API_KEY') {
            showError('Необходимо указать API-ключ OMDb. Получите его на omdbapi.com/apikey.aspx');
        } else {
            showError('Произошла ошибка при загрузке данных. Проверьте соединение с интернетом.');
            M.toast({ html: `Ошибка: ${error.message}`, classes: 'rounded' });
        }

        console.error('Ошибка запроса к OMDb API:', error);
    }
}

/**
 * Отрисовывает карточки фильмов в сетке
 * @param {Array} movies — массив объектов фильмов из OMDb
 */
function renderMovies(movies) {
    movies.forEach((movie, index) => {
        const card = createMovieCard(movie, index);
        moviesGrid.appendChild(card);
    });
}

/**
 * Создаёт HTML-элемент карточки фильма
 * @param {Object} movie — объект фильма { Title, Year, imdbID, Type, Poster }
 * @param {number} index — порядковый номер для задержки анимации
 * @returns {HTMLElement} — DOM-элемент карточки
 */
function createMovieCard(movie, index) {
    const card = document.createElement('div');
    card.classList.add('movie-card');

    // Задержка анимации появления для каскадного эффекта
    card.style.animationDelay = `${index * 0.08}s`;

    // Определяем CSS-класс для бейджа типа
    const typeClass = getTypeClass(movie.Type);
    const typeLabel = getTypeLabel(movie.Type);

    // Собираем карточку
    card.innerHTML = `
        <div class="movie-poster-wrapper">
            <div class="poster-placeholder">
                <i class="material-icons">movie_creation</i>
                <span>Нет постера</span>
            </div>
        </div>
        <div class="movie-info">
            <h3 class="movie-title" title="${movie.Title}">${movie.Title}</h3>
            <div class="movie-meta">
                <span class="movie-year">${movie.Year}</span>
                <span class="movie-type ${typeClass}">${typeLabel}</span>
            </div>
        </div>
    `;

    // Если есть постер — подгружаем, при ошибке остаётся заглушка
    if (movie.Poster && movie.Poster !== 'N/A') {
        const wrapper = card.querySelector('.movie-poster-wrapper');
        const placeholder = wrapper.querySelector('.poster-placeholder');
        const img = document.createElement('img');
        img.className = 'movie-poster';
        img.alt = movie.Title;
        img.loading = 'lazy';

        img.addEventListener('load', () => {
            placeholder.style.display = 'none';
        });

        img.addEventListener('error', () => {
            img.style.display = 'none';
        });

        img.src = movie.Poster;
        wrapper.appendChild(img);
    }

    return card;
}

/**
 * Возвращает CSS-класс для бейджа типа контента
 * @param {string} type — тип из OMDb ("movie", "series", "game")
 * @returns {string}
 */
function getTypeClass(type) {
    const classes = {
        movie: 'type-movie',
        series: 'type-series',
        game: 'type-game',
    };
    return classes[type] || 'type-other';
}

/**
 * Возвращает читаемое название типа
 * @param {string} type — тип из OMDb
 * @returns {string}
 */
function getTypeLabel(type) {
    const labels = {
        movie: 'Фильм',
        series: 'Сериал',
        game: 'Игра',
    };
    return labels[type] || type;
}

// ===========================
// Вспомогательные функции UI
// ===========================

/** Показать прелоадер */
function showPreloader() {
    preloader.classList.add('active');
}

/** Скрыть прелоадер */
function hidePreloader() {
    preloader.classList.remove('active');
}

/** Очистить сетку карточек */
function clearMovies() {
    moviesGrid.innerHTML = '';
}

/**
 * Показать сообщение об ошибке
 * @param {string} message — текст сообщения
 */
function showError(message) {
    errorText.textContent = message;
    errorMessage.style.display = 'block';
}

/** Скрыть сообщение об ошибке */
function hideError() {
    errorMessage.style.display = 'none';
}

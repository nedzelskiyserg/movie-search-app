# Movie Search - Веб-сервис поиска фильмов

Веб-приложение для поиска фильмов, сериалов и игр с использованием [OMDb API](https://www.omdbapi.com/).

![Скриншот приложения](screenshot.png)

## Возможности

- Поиск фильмов по названию
- Фильтрация по типу контента (фильмы, сериалы)
- Карточки с постерами, названиями и годом выпуска
- Адаптивный дизайн с темной темой
- Кастомный прелоадер и обработка ошибок

## Технологии

- HTML5, CSS3 (CSS Grid, Flexbox, анимации)
- JavaScript (ES6+, async/await, Fetch API)
- [Materialize CSS](https://materializecss.com/) - UI-фреймворк
- [OMDb API](https://www.omdbapi.com/) - база данных фильмов

## Запуск

1. Клонируйте репозиторий:
   ```bash
   git clone https://github.com/nedzelskiyserg/movie-search-app.git
   cd movie-search-app
   ```

2. Получите бесплатный API-ключ на [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx).

3. Откройте файл `js/main.js` и замените `YOUR_API_KEY` на полученный ключ:
   ```js
   const API_KEY = 'ваш_ключ_здесь';
   ```

4. Откройте `index.html` в браузере или запустите локальный сервер:
   ```bash
   npx serve .
   ```

## Структура проекта

```
movie-search-app/
├── index.html          # Главная страница
├── css/
│   └── style.css       # Стили приложения
├── js/
│   └── main.js         # Логика приложения
├── favicon.svg         # Иконка сайта
└── README.md           # Документация
```

## Автор

**Недзельский Сергей Васильевич**
Группа ТКБО-05-23, РТУ МИРЭА
Дисциплина: "Верстка и создание приложений"
2025

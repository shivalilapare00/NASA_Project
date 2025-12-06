const API_KEY = "DEMO_KEY";
const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const container = document.getElementById("current-image-container");
const historyList = document.getElementById("search-history");

// LOAD IMAGE OF TODAY ON PAGE LOAD
document.addEventListener("DOMContentLoaded", () => {
    getCurrentImageOfTheDay();
    addSearchToHistory();
});

// 1️⃣ Fetch today's image
async function getCurrentImageOfTheDay() {
    const currentDate = new Date().toISOString().split("T")[0];
    await fetchImage(currentDate);
}

// 2️⃣ Fetch selected date image
async function getImageOfTheDay(date) {
    await fetchImage(date);
    saveSearch(date);
    addSearchToHistory();
}

// API FETCH FUNCTION
async function fetchImage(date) {
    try {
        const response = await fetch(
            `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${date}`
        );
        const data = await response.json();

        if (data.error) {
            container.innerHTML = `<p>${data.error.message}</p>`;
            return;
        }

        displayImage(data);

    } catch (error) {
        container.innerHTML = "<p>Failed to load data. Check your internet.</p>";
    }
}

// DISPLAY ON SCREEN
function displayImage(data) {
    container.innerHTML = `
        <h2>${data.title}</h2>
        <p>Date: ${data.date}</p>
        <img src="${data.url}" alt="NASA Image" />
        <p>${data.explanation}</p>
    `;
}

// 3️⃣ Save search dates
function saveSearch(date) {
    let searches = JSON.parse(localStorage.getItem("searches")) || [];

    if (!searches.includes(date)) {
        searches.push(date);
    }

    localStorage.setItem("searches", JSON.stringify(searches));
}

// 4️⃣ Display search history
function addSearchToHistory() {
    const searches = JSON.parse(localStorage.getItem("searches")) || [];

    historyList.innerHTML = "";

    searches.forEach(date => {
        const li = document.createElement("li");
        li.textContent = date;

        li.addEventListener("click", () => {
            fetchImage(date);
        });

        historyList.appendChild(li);
    });
}

// FORM SUBMIT
form.addEventListener("submit", e => {
    e.preventDefault();
    const date = input.value;
    getImageOfTheDay(date);
});

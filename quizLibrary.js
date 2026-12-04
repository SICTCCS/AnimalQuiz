/* ==================================
   ANIMAL QUIZ DATA
   ================================== */

const quizzes = [
    // External Anatomy
    { name: "Cat Anatomy", animal: "cat", category: "external", id: "958208184", icon: "🐈" },
    { name: "Cow Anatomy", animal: "cow", category: "external", id: "885605066", icon: "🐄" },
    { name: "Dog Anatomy", animal: "dog", category: "external", id: "956478923", icon: "🐕" },
    { name: "Goat Anatomy", animal: "goat", category: "external", id: "958088760", icon: "🐐" },
    { name: "Horse Anatomy", animal: "horse", category: "external", id: "958052578", icon: "🐎" },
    { name: "Pig Anatomy", animal: "pig", category: "external", id: "958201981", icon: "🐖" },
    { name: "Sheep Anatomy", animal: "sheep", category: "external", id: "957935575", icon: "🐑" },
    { name: "Dog Teeth", animal: "dog", category: "external", id: "1384689827", icon: "🐕" },
    { name: "Dog Skeleton", animal: "dog", category: "external", id: "1385057370", icon: "🐕" },

    // Body Systems
    { name: "Tooth", animal: "general", category: "body", id: "1369683004", icon: "🦷" },
    { name: "Dog Tooth", animal: "dog", category: "body", id: "1379923573", icon: "🐕" },
    { name: "Bone Anatomy", animal: "general", category: "body", id: "1386722833", icon: "🦴" },
    { name: "Bone Anatomy Detail", animal: "general", category: "body", id: "1387143822", icon: "🦴" },
    { name: "Bonegram", animal: "general", category: "body", id: "1388379826", icon: "🦴" },
    { name: "Dog Muscle", animal: "dog", category: "body", id: "1388762574", icon: "🐕" },

    // Directional Terms
    { name: "Horse Directional Terms", animal: "horse", category: "directional", id: "1379912909", icon: "🐎" },
    { name: "Bird Directional Terms", animal: "bird", category: "directional", id: "1376020919", icon: "🐦" },
    { name: "Dog Directional Terms", animal: "dog", category: "directional", id: "1376949089", icon: "🐕" },

    // Cells
    { name: "Hair Cell One", animal: "general", category: "cells", id: "1381450760", icon: "🔬" },
    { name: "Cell Layers", animal: "general", category: "cells", id: "1382628131", icon: "🔬" },
    { name: "Cell Layers Part 2", animal: "general", category: "cells", id: "1382631206", icon: "🔬" },
    { name: "Cell Detail", animal: "general", category: "cells", id: "1382647716", icon: "🔬" },
    { name: "Hair Cell Two", animal: "general", category: "cells", id: "1383863532", icon: "🔬" },
    { name: "Muscle", animal: "general", category: "cells", id: "1384672497", icon: "💪" },
    { name: "Tissue One", animal: "general", category: "cells", id: "1384680661", icon: "🔬" },
    { name: "Tissue Two", animal: "general", category: "cells", id: "1384683004", icon: "🔬" },
    { name: "Tissue Three", animal: "general", category: "cells", id: "1384684282", icon: "🔬" }
];

// Find the HTML elements once so we can reuse them.
const quizGrid = document.getElementById("quizGrid");
const quizSearch = document.getElementById("quizSearch");
const animalFilter = document.getElementById("animalFilter");
const categoryFilter = document.getElementById("categoryFilter");
const noResults = document.getElementById("noResults");

// Convert short category codes into readable names.
const categoryNames = {
    external: "External Anatomy",
    body: "Body Systems",
    directional: "Directional Terms",
    cells: "Cells"
};

function displayQuizzes() {
    // Clear old cards before showing the new results.
    quizGrid.innerHTML = "";
    const search = quizSearch.value.trim().toLowerCase();
    const animal = animalFilter.value;
    const category = categoryFilter.value;
    let count = 0;

    // A quiz must match all three filters to be displayed.
    for (const quiz of quizzes) {
        const matchesSearch = quiz.name.toLowerCase().includes(search) ||
            categoryNames[quiz.category].toLowerCase().includes(search);
        const matchesAnimal = animal === "all" || quiz.animal === animal;
        const matchesCategory = category === "all" || quiz.category === category;

        if (matchesSearch && matchesAnimal && matchesCategory) {
            createCard(quiz);
            count++;
        }
    }
    noResults.hidden = count > 0;
}

function createCard(quiz) {
    // Bootstrap: one card on phones, two on tablets, three on desktops.
    const column = document.createElement("div");
    column.className = "col-12 col-md-6 col-lg-4";

    // The entire card is a link, not a button inside another link.
    const card = document.createElement("a");
    card.className = "card quiz-card h-100 " + quiz.animal + "-card";
    card.href = "gamePlayer.html?game=" + quiz.id +
        "&title=" + encodeURIComponent(quiz.name);

    // Template literals insert quiz data into the card's HTML.
    card.innerHTML = `
        <div class="card-body text-center d-flex flex-column align-items-center">
            <div class="quiz-icon" aria-hidden="true">${quiz.icon}</div>
            <h3 class="card-title">${quiz.name}</h3>
            <p class="card-text">${categoryNames[quiz.category]}</p>
            <span class="quiz-button mt-auto">Play Quiz →</span>
        </div>
    `;
    column.appendChild(card);
    quizGrid.appendChild(column);
}

// Refresh the cards whenever the user changes a filter.
quizSearch.addEventListener("input", displayQuizzes);
animalFilter.addEventListener("change", displayQuizzes);
categoryFilter.addEventListener("change", displayQuizzes);
displayQuizzes();
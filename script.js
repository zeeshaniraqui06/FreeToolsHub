// HTML elements ko select karo

const searchInput = document.getElementById("searchInput");

const searchButton = document.getElementById("searchButton");

const toolCards = document.querySelectorAll(".tool-card");


// Search function

function searchTools() {

    const searchText = searchInput.value.toLowerCase().trim();

    toolCards.forEach(function(card) {

        const toolName = card.querySelector("h3").textContent.toLowerCase();

        if (toolName.includes(searchText)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}


// Button click par search

searchButton.addEventListener("click", searchTools);


// Typing karte hi search

searchInput.addEventListener("input", searchTools);
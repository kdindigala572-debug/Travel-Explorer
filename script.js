
const destinations = [
    {
        id: 1,
        name: "Bali",
        country: "Indonesia",
        category: "Beach",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80",
        description: "Discover tropical beaches, beautiful temples and peaceful island views."
    },
    {
        id: 2,
        name: "Swiss Alps",
        country: "Switzerland",
        category: "Mountain",
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=900&q=80",
        description: "Enjoy snow-covered mountains, fresh air and stunning natural scenery."
    },
    {
        id: 3,
        name: "Paris",
        country: "France",
        category: "City",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80",
        description: "Experience romantic streets, beautiful architecture and famous landmarks."
    },
    {
        id: 4,
        name: "Maldives",
        country: "Maldives",
        category: "Beach",
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80",
        description: "Relax beside crystal-clear water and enjoy tropical island life."
    },
    {
        id: 5,
        name: "Tokyo",
        country: "Japan",
        category: "City",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=80",
        description: "Explore modern technology, colourful streets and traditional culture."
    },
    {
        id: 6,
        name: "Amazon Rainforest",
        country: "Brazil",
        category: "Nature",
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80",
        description: "Discover incredible greenery, wildlife and beautiful natural landscapes."
    },
    {
        id: 7,
        name: "Santorini",
        country: "Greece",
        category: "Beach",
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=80",
        description: "Enjoy white buildings, blue waters and unforgettable sunsets."
    },
    {
        id: 8,
        name: "Manali",
        country: "India",
        category: "Mountain",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
        description: "Experience beautiful Himalayan views, adventure and peaceful valleys."
    },
    {
        id: 9,
        name: "Bali Forest",
        country: "Indonesia",
        category: "Nature",
        image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=80",
        description: "Explore lush green forests and enjoy a relaxing nature escape."
    }
];

let favorites = JSON.parse(
    localStorage.getItem("wanderlyFavorites") || "[]"
);

let selectedCategory = "All";

const destinationGrid = document.getElementById("destinationGrid");
const favoriteGrid = document.getElementById("favoriteGrid");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");

function createCard(place) {
    const isSaved = favorites.includes(place.id);

    return `
        <article class="destination-card">
            <div class="image-wrap" data-view="${place.id}">
                <img src="${place.image}" alt="${place.name}" loading="lazy">
                <span class="category-tag">${place.category}</span>
                <button class="favorite-btn ${isSaved ? "saved" : ""}"
                    data-favorite="${place.id}"
                    aria-label="Toggle favorite"
                    onclick="event.stopPropagation()">
                    ${isSaved ? "♥" : "♡"}
                </button>
            </div>

            <div class="card-info">
                <h3>${place.name}</h3>
                <div class="card-location">📍 ${place.country}</div>
                <p>${place.description}</p>
                <div class="card-bottom">
                    <span>✦ Travel inspiration</span>
                    <button class="view-btn" data-view="${place.id}">
                        Explore →
                    </button>
                </div>
            </div>
        </article>
    `;
}

function renderDestinations() {
    const search = searchInput.value.toLowerCase().trim();

    const filtered = destinations.filter(place => {
        const matchesCategory =
            selectedCategory === "All" ||
            place.category === selectedCategory;

        const matchesSearch =
            place.name.toLowerCase().includes(search) ||
            place.country.toLowerCase().includes(search) ||
            place.category.toLowerCase().includes(search);

        return matchesCategory && matchesSearch;
    });

    destinationGrid.innerHTML =
        filtered.map(createCard).join("");

    noResults.hidden = filtered.length !== 0;
}

function renderFavorites() {
    const savedPlaces = destinations.filter(place =>
        favorites.includes(place.id)
    );

    favoriteGrid.innerHTML =
        savedPlaces.map(createCard).join("");

    document.getElementById("emptyFavorites").hidden =
        savedPlaces.length !== 0;

    document.getElementById("favCount").textContent =
        favorites.length;
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    localStorage.setItem(
        "wanderlyFavorites",
        JSON.stringify(favorites)
    );

    renderDestinations();
    renderFavorites();
}

document.getElementById("filters").addEventListener("click", event => {
    const button = event.target.closest(".filter");

    if (!button) return;

    document.querySelectorAll(".filter").forEach(btn =>
        btn.classList.remove("active")
    );

    button.classList.add("active");
    selectedCategory = button.dataset.category;

    renderDestinations();
});

searchInput.addEventListener("input", renderDestinations);

document.addEventListener("click", event => {
    const favoriteButton = event.target.closest("[data-favorite]");

    if (favoriteButton) {
        toggleFavorite(Number(favoriteButton.dataset.favorite));
        return;
    }

    const viewButton = event.target.closest("[data-view]");

    if (viewButton) {
        openDestination(Number(viewButton.dataset.view));
    }
});

const modal = document.getElementById("destinationModal");
let currentDestination = null;

function openDestination(id) {
    const place = destinations.find(item => item.id === id);

    if (!place) return;

    currentDestination = place;

    document.getElementById("modalImage").src = place.image;
    document.getElementById("modalImage").alt = place.name;
    document.getElementById("modalCategory").textContent =
        place.category + " • " + place.country;

    document.getElementById("modalTitle").textContent = place.name;

    document.getElementById("modalDescription").textContent =
        place.description;

    updateModalButton();

    modal.classList.add("show");
}

function updateModalButton() {
    const button = document.getElementById("modalFavorite");

    if (!currentDestination) return;

    const saved = favorites.includes(currentDestination.id);

    button.textContent = saved
        ? "♥ Remove from Favorites"
        : "♡ Add to Favorites";
}

document.getElementById("modalFavorite").addEventListener("click", () => {
    if (!currentDestination) return;

    toggleFavorite(currentDestination.id);
    updateModalButton();
});

document.getElementById("closeModal").addEventListener("click", () => {
    modal.classList.remove("show");
});

modal.addEventListener("click", event => {
    if (event.target === modal) {
        modal.classList.remove("show");
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        modal.classList.remove("show");
    }
});

// Load saved favourites and destinations
renderDestinations();
renderFavorites();

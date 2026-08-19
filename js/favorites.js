const favoritesContainer =
  document.getElementById("favorites-container");

const FAVORITES_KEY = "favoriteMeals";

function getFavoriteIds() {
  try {
    const favorites =
      localStorage.getItem(FAVORITES_KEY);

    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    console.error("Invalid favorites data:", error);
    return [];
  }
}

function saveFavoriteIds(ids) {
  localStorage.setItem(
    FAVORITES_KEY,
    JSON.stringify(ids)
  );
}

function displayEmptyFavorites() {
  favoritesContainer.innerHTML = `
    <div class="col-12">

      <div class="text-center py-5">

        <i class="bi bi-heart display-1 text-danger"></i>

        <h2 class="fw-bold mt-4">
          No Favorite Recipes Yet
        </h2>

        <p class="text-secondary mb-4">
          Start exploring recipes and save your
          favorite meals here.
        </p>

        <a href="index.html" class="btn btn-warning">
          <i class="bi bi-search me-1"></i>
          Explore Recipes
        </a>

      </div>

    </div>
  `;
}

function displayFavorites(meals) {
  favoritesContainer.innerHTML = "";

  meals.forEach((meal) => {
    const card = document.createElement("div");

    card.className = "col";

    card.innerHTML = `
      <div class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">

        <img
          src="${meal.strMealThumb}"
          class="card-img-top"
          alt="${meal.strMeal}"
        >

        <div class="card-body d-flex flex-column p-4">

          <h5 class="card-title fw-semibold mb-3">
            ${meal.strMeal}
          </h5>

          <div class="d-flex gap-2 mt-auto">

            <a
              href="recipe-details.html?id=${meal.idMeal}"
              class="btn btn-warning flex-grow-1"
            >
              View Recipe
              <i class="bi bi-arrow-right ms-1"></i>
            </a>

            <button
              type="button"
              class="btn btn-outline-danger remove-favorite-btn"
              data-meal-id="${meal.idMeal}"
              aria-label="Remove ${meal.strMeal}"
            >
              <i class="bi bi-trash"></i>
            </button>

          </div>

        </div>

      </div>
    `;

    favoritesContainer.appendChild(card);
  });

  setupRemoveFavoriteButtons();
}

function removeFavorite(mealId) {
  const ids = getFavoriteIds();

  const updatedIds = ids.filter(
    (id) => String(id) !== String(mealId)
  );

  saveFavoriteIds(updatedIds);

  loadFavorites();
}

function setupRemoveFavoriteButtons() {
  document
    .querySelectorAll(".remove-favorite-btn")
    .forEach((button) => {

      button.addEventListener("click", () => {
        removeFavorite(button.dataset.mealId);
      });

    });
}

async function loadFavorites() {
  if (!favoritesContainer) return;

  const favoriteIds = getFavoriteIds();

  if (favoriteIds.length === 0) {
    displayEmptyFavorites();
    return;
  }

  favoritesContainer.innerHTML = `
    <div class="col-12 text-center py-5">

      <div class="spinner-border text-warning"></div>

      <p class="text-secondary mt-3">
        Loading your favorite recipes...
      </p>

    </div>
  `;

  try {
    const meals = await Promise.all(
      favoriteIds.map((id) => getMealById(id))
    );

    const validMeals = meals.filter(Boolean);

    if (validMeals.length === 0) {
      displayEmptyFavorites();
      return;
    }

    displayFavorites(validMeals);

  } catch (error) {
    console.error(error);

    favoritesContainer.innerHTML = `
      <div class="col-12">
        <div class="alert alert-danger text-center">
          Failed to load your favorite recipes.
          Please try again later.
        </div>
      </div>
    `;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadFavorites();
});
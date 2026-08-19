const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");

const searchPageTitle =
  document.getElementById("search-page-title");

const searchPageDescription =
  document.getElementById("search-page-description");

function displayMeals(meals) {
  if (!searchResults) return;

  searchResults.innerHTML = "";

  if (!meals || meals.length === 0) {
    searchResults.innerHTML = `
      <div class="col-12">
        <div class="text-center py-5">

          <i class="bi bi-search display-4 text-secondary"></i>

          <h3 class="fw-semibold mt-3">
            No Recipes Found
          </h3>

          <p class="text-secondary">
            Try searching for another recipe.
          </p>

        </div>
      </div>
    `;

    return;
  }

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

          <a
            href="recipe-details.html?id=${meal.idMeal}"
            class="btn btn-warning mt-auto"
          >
            View Recipe
            <i class="bi bi-arrow-right ms-1"></i>
          </a>

        </div>

      </div>
    `;

    searchResults.appendChild(card);
  });
}

function showLoading() {
  searchResults.innerHTML = `
    <div class="col-12 text-center py-5">

      <div class="spinner-border text-warning"></div>

      <p class="text-secondary mt-3">
        Loading recipes...
      </p>

    </div>
  `;
}

function showSearchError() {
  searchResults.innerHTML = `
    <div class="col-12">

      <div class="alert alert-danger text-center">

        <i class="bi bi-exclamation-triangle me-2"></i>

        Something went wrong.
        Please try again later.

      </div>

    </div>
  `;
}

async function searchByName(name) {
  try {
    searchPageTitle.textContent =
      `Search Results for "${name}"`;

    searchPageDescription.textContent =
      "Here are the recipes we found for your search.";

    searchInput.value = name;

    showLoading();

    const meals = await searchMeals(name);

    displayMeals(meals);
  } catch (error) {
    console.error(error);
    showSearchError();
  }
}

async function searchByCategory(category) {
  try {
    searchPageTitle.textContent =
      `${category} Recipes`;

    searchPageDescription.textContent =
      `Explore delicious recipes from the ${category} category.`;

    showLoading();

    const meals = await getMealsByCategory(category);

    displayMeals(meals);
  } catch (error) {
    console.error(error);
    showSearchError();
  }
}

function setupSearchForm() {
  if (!searchForm) return;

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const value = searchInput.value.trim();

    if (!value) {
      searchInput.focus();
      return;
    }

    window.location.href =
      `search.html?search=${encodeURIComponent(value)}`;
  });
}

async function loadSearchPage() {
  const params = new URLSearchParams(
    window.location.search
  );

  const searchValue = params.get("search");
  const categoryValue = params.get("category");

  if (categoryValue) {
    await searchByCategory(categoryValue);
    return;
  }

  if (searchValue) {
    await searchByName(searchValue);
    return;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setupSearchForm();
  loadSearchPage();
});
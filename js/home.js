const categoriesContainer =
  document.getElementById("home-categories");

function displayCategories(categories) {
  if (!categoriesContainer) return;

  categoriesContainer.innerHTML = "";

  categories.slice(0, 4).forEach((category) => {
    const categoryCard = document.createElement("div");

    categoryCard.className = "col";

    categoryCard.innerHTML = `
      <div class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">

        <img
          src="${category.strCategoryThumb}"
          class="card-img-top"
          alt="${category.strCategory}"
        >

        <div class="card-body text-center p-4">

          <h5 class="card-title fw-semibold mb-3">
            ${category.strCategory}
          </h5>

          <a
            href="search.html?category=${encodeURIComponent(
              category.strCategory
            )}"
            class="btn btn-outline-warning"
          >
            Explore
            <i class="bi bi-arrow-right ms-1"></i>
          </a>

        </div>

      </div>
    `;

    categoriesContainer.appendChild(categoryCard);
  });
}

async function loadHomeCategories() {
  if (!categoriesContainer) return;

  categoriesContainer.innerHTML = `
    <div class="col-12 text-center py-5">
      <div class="spinner-border text-warning"></div>
      <p class="text-secondary mt-3">
        Loading categories...
      </p>
    </div>
  `;

  try {
    const categories = await getCategories();

    displayCategories(categories);
  } catch (error) {
    console.error(error);

    categoriesContainer.innerHTML = `
      <div class="col-12">
        <div class="alert alert-danger text-center">
          Failed to load categories.
          Please try again later.
        </div>
      </div>
    `;
  }
}

function setupHeroSearch() {
  const form = document.getElementById("hero-search-form");
  const input = document.getElementById("hero-search-input");

  if (!form || !input) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const value = input.value.trim();

    if (!value) {
      input.focus();
      return;
    }

    window.location.href =
      `search.html?search=${encodeURIComponent(value)}`;
  });
}

function setupSurpriseMe() {
  const button = document.getElementById("surprise-me-btn");

  if (!button) return;

  button.addEventListener("click", async () => {
    button.disabled = true;

    button.innerHTML = `
      <span
        class="spinner-border spinner-border-sm me-2"
      ></span>
      Loading...
    `;

    try {
      const meal = await getRandomMeal();

      if (!meal) {
        throw new Error("Meal not found");
      }

      window.location.href =
        `recipe-details.html?id=${meal.idMeal}`;

    } catch (error) {
      console.error(error);

      button.disabled = false;

      button.innerHTML = `
        <i class="bi bi-shuffle me-2"></i>
        Surprise Me
      `;

      alert(
        "Unable to load a random meal. Please try again."
      );
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadHomeCategories();
  setupHeroSearch();
  setupSurpriseMe();
});
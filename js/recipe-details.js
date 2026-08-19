const recipeDetailsContainer =
  document.getElementById("recipe-details");

const FAVORITES_KEY = "favoriteMeals";
const PLANNER_KEY = "mealPlanner";

function getRecipeIdFromURL() {
  const params = new URLSearchParams(
    window.location.search
  );

  return params.get("id");
}

function getMealIngredients(meal) {
  const ingredients = [];

  for (let i = 1; i <= 20; i++) {

    const ingredient =
      meal[`strIngredient${i}`];

    const measure =
      meal[`strMeasure${i}`];

    if (
      ingredient &&
      ingredient.trim() !== ""
    ) {
      ingredients.push({
        ingredient: ingredient.trim(),
        measure: measure
          ? measure.trim()
          : ""
      });
    }
  }

  return ingredients;
}

function formatInstructions(instructions) {
  if (!instructions) {
    return `
      <p>
        No instructions available for this recipe.
      </p>
    `;
  }

  const steps = instructions
    .split(/\r?\n/)
    .map((step) => step.trim())
    .filter(Boolean);

  if (steps.length === 1) {
    return `<p>${steps[0]}</p>`;
  }

  return `
    <ol class="ps-3">
      ${steps
        .map(
          (step) => `
            <li class="mb-3">
              ${step}
            </li>
          `
        )
        .join("")}
    </ol>
  `;
}

function displayRecipeDetails(meal) {
  const ingredients =
    getMealIngredients(meal);

  const ingredientsHTML =
    ingredients.length
      ? ingredients
          .map(
            (item) => `
              <li class="list-group-item border-0 px-0">
                <i class="bi bi-check2-circle text-warning me-2"></i>

                <strong>
                  ${item.measure}
                </strong>

                ${item.ingredient}
              </li>
            `
          )
          .join("")
      : `
        <li class="list-group-item border-0 px-0">
          No ingredients available.
        </li>
      `;

  recipeDetailsContainer.innerHTML = `
    <div class="row g-5 align-items-start">

      <div class="col-lg-5">

        <img
          src="${meal.strMealThumb}"
          alt="${meal.strMeal}"
          class="img-fluid rounded-4 shadow-sm w-100 recipe-main-image"
        >

      </div>

      <div class="col-lg-7">

        <div class="mb-3">

          <span class="badge text-bg-warning me-2">
            <i class="bi bi-tag me-1"></i>
            ${meal.strCategory || "Recipe"}
          </span>

          <span class="badge text-bg-light border">
            <i class="bi bi-globe2 me-1"></i>
            ${meal.strArea || "International"}
          </span>

        </div>

        <h1 class="display-5 fw-bold mb-3">
          ${meal.strMeal}
        </h1>

        <p class="text-secondary mb-4">
          Discover how to prepare this delicious
          ${meal.strMeal} recipe.
        </p>

        <div class="d-flex flex-wrap gap-2 mb-4">

          <button
            type="button"
            id="favorite-btn"
            class="btn btn-outline-danger"
            data-meal-id="${meal.idMeal}"
          >
            <i class="bi bi-heart me-1"></i>
            Add to Favorites
          </button>

          <button
            type="button"
            id="planner-btn"
            class="btn btn-outline-warning"
            data-meal-id="${meal.idMeal}"
          >
            <i class="bi bi-calendar-plus me-1"></i>
            Add to Meal Planner
          </button>

        </div>

        ${
          meal.strTags
            ? `
              <div class="mb-3">
                ${meal.strTags
                  .split(",")
                  .map(
                    (tag) => `
                      <span class="badge text-bg-light border me-1 mb-1">
                        #${tag.trim()}
                      </span>
                    `
                  )
                  .join("")}
              </div>
            `
            : ""
        }

      </div>

    </div>

    <div class="row g-5 mt-4">

      <div class="col-lg-5">

        <div class="card border-0 shadow-sm rounded-4 h-100">

          <div class="card-body p-4">

            <h2 class="h4 fw-bold mb-4">
              <i class="bi bi-basket2 text-warning me-2"></i>
              Ingredients
            </h2>

            <ul class="list-group list-group-flush">
              ${ingredientsHTML}
            </ul>

          </div>

        </div>

      </div>

      <div class="col-lg-7">

        <div class="card border-0 shadow-sm rounded-4 h-100">

          <div class="card-body p-4">

            <h2 class="h4 fw-bold mb-4">
              <i class="bi bi-list-check text-warning me-2"></i>
              Instructions
            </h2>

            <div class="text-secondary">
              ${formatInstructions(
                meal.strInstructions
              )}
            </div>

          </div>

        </div>

      </div>

    </div>

    ${
      meal.strYoutube
        ? `
          <div class="mt-5 text-center">

            <a
              href="${meal.strYoutube}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-danger btn-lg"
            >
              <i class="bi bi-youtube me-2"></i>
              Watch Recipe Video
            </a>

          </div>
        `
        : ""
    }
  `;

  setupRecipeActions(meal);
}

function updateFavoriteButton(button, isFavorite) {
  if (isFavorite) {

    button.innerHTML = `
      <i class="bi bi-heart-fill me-1"></i>
      Added to Favorites
    `;

    button.classList.remove(
      "btn-outline-danger"
    );

    button.classList.add("btn-danger");

  } else {

    button.innerHTML = `
      <i class="bi bi-heart me-1"></i>
      Add to Favorites
    `;

    button.classList.remove("btn-danger");

    button.classList.add(
      "btn-outline-danger"
    );
  }
}

function setupRecipeActions(meal) {

  const favoriteButton =
    document.getElementById("favorite-btn");

  const plannerButton =
    document.getElementById("planner-btn");

  /* Favorites */

  if (favoriteButton) {

    let favoriteIds =
      JSON.parse(
        localStorage.getItem(
          FAVORITES_KEY
        )
      ) || [];

    const mealId =
      String(meal.idMeal);

    const isFavorite =
      favoriteIds.some(
        (id) =>
          String(id) === mealId
      );

    updateFavoriteButton(
      favoriteButton,
      isFavorite
    );

    favoriteButton.addEventListener(
      "click",
      () => {

        let ids =
          JSON.parse(
            localStorage.getItem(
              FAVORITES_KEY
            )
          ) || [];

        const exists =
          ids.some(
            (id) =>
              String(id) === mealId
          );

        if (exists) {

          ids = ids.filter(
            (id) =>
              String(id) !== mealId
          );

          updateFavoriteButton(
            favoriteButton,
            false
          );

        } else {

          ids.push(mealId);

          updateFavoriteButton(
            favoriteButton,
            true
          );
        }

        localStorage.setItem(
          FAVORITES_KEY,
          JSON.stringify(ids)
        );
      }
    );
  }

  /* Meal Planner */

  if (!plannerButton) return;

  const modalElement =
    document.getElementById(
      "mealPlannerModal"
    );

  const daySelect =
    document.getElementById(
      "planner-day"
    );

  const confirmButton =
    document.getElementById(
      "confirm-planner-btn"
    );

  const message =
    document.getElementById(
      "planner-modal-message"
    );

  if (
    !modalElement ||
    !daySelect ||
    !confirmButton ||
    !message
  ) {
    return;
  }

  const modal =
    new bootstrap.Modal(
      modalElement
    );

  plannerButton.addEventListener(
    "click",
    () => {

      daySelect.value = "";
      message.innerHTML = "";

      modal.show();
    }
  );

  confirmButton.addEventListener(
    "click",
    () => {

      const selectedDay =
        daySelect.value;

      if (!selectedDay) {

        message.innerHTML = `
          <div class="alert alert-danger py-2">
            <i class="bi bi-exclamation-circle me-1"></i>
            Please select a day.
          </div>
        `;

        return;
      }

      let planner =
        JSON.parse(
          localStorage.getItem(
            PLANNER_KEY
          )
        ) || {};

      if (!planner[selectedDay]) {
        planner[selectedDay] = [];
      }

      const mealId =
        String(meal.idMeal);

      const alreadyAdded =
        planner[selectedDay].some(
          (id) =>
            String(id) === mealId
        );

      if (alreadyAdded) {

        message.innerHTML = `
          <div class="alert alert-warning py-2">
            This meal is already planned for
            <strong>${selectedDay}</strong>.
          </div>
        `;

        return;
      }

      planner[selectedDay].push(
        mealId
      );

      localStorage.setItem(
        PLANNER_KEY,
        JSON.stringify(planner)
      );

      message.innerHTML = `
        <div class="alert alert-success py-2">
          <i class="bi bi-check-circle me-1"></i>
          <strong>${meal.strMeal}</strong>
          was added to
          <strong>${selectedDay}</strong>.
        </div>
      `;

      plannerButton.innerHTML = `
        <i class="bi bi-calendar-check me-1"></i>
        Added to Planner
      `;

      plannerButton.classList.remove(
        "btn-outline-warning"
      );

      plannerButton.classList.add(
        "btn-warning"
      );

      setTimeout(() => {
        modal.hide();
      }, 1000);
    }
  );
}

function showRecipeError(message) {

  recipeDetailsContainer.innerHTML = `
    <div class="text-center py-5">

      <i class="bi bi-exclamation-triangle display-4 text-danger"></i>

      <h2 class="fw-bold mt-3">
        Recipe Not Found
      </h2>

      <p class="text-secondary">
        ${message}
      </p>

      <a
        href="index.html"
        class="btn btn-warning mt-2"
      >
        <i class="bi bi-house me-1"></i>
        Back to Home
      </a>

    </div>
  `;
}

async function loadRecipeDetails() {

  const recipeId =
    getRecipeIdFromURL();

  if (!recipeId) {

    showRecipeError(
      "No recipe ID was provided."
    );

    return;
  }

  try {

    const meal =
      await getMealById(recipeId);

    if (!meal) {

      showRecipeError(
        "We couldn't find this recipe."
      );

      return;
    }

    document.title =
      `${meal.strMeal} - Smart Recipe Finder`;

    displayRecipeDetails(meal);

  } catch (error) {

    console.error(error);

    showRecipeError(
      "Something went wrong while loading the recipe."
    );
  }
}

document.addEventListener(
  "DOMContentLoaded",
  () => {
    loadRecipeDetails();
  }
);
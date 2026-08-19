// Meal Planner Page

const plannerContainer = document.getElementById("planner-container");

const PLANNER_KEY = "mealPlanner";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

// Get Planner Data

function getPlannerData() {
  const planner = localStorage.getItem(PLANNER_KEY);

  if (!planner) {
    return {};
  }

  try {
    return JSON.parse(planner);
  } catch (error) {
    console.error("Invalid planner data:", error);

    return {};
  }
}

// Save Planner Data

function savePlannerData(planner) {
  localStorage.setItem(PLANNER_KEY, JSON.stringify(planner));
}

// Display Loading

function displayPlannerLoading() {
  if (!plannerContainer) return;

  plannerContainer.innerHTML = `
        <div class="col-12 text-center py-5">

            <div
                class="spinner-border text-warning"
                role="status"
            >
                <span class="visually-hidden">
                    Loading...
                </span>
            </div>

            <p class="text-secondary mt-3">
                Loading your meal planner...
            </p>

        </div>
    `;
}

// Display Empty Planner

function displayEmptyPlanner() {
  if (!plannerContainer) return;

  plannerContainer.innerHTML = `
        <div class="col-12">

            <div class="text-center py-5">

                <i class="bi bi-calendar-x display-1 text-secondary"></i>

                <h2 class="fw-bold mt-4">
                    Your Meal Planner is Empty
                </h2>

                <p class="text-secondary mb-4">
                    Start exploring recipes and add meals
                    to your weekly plan.
                </p>

                <a
                    href="index.html"
                    class="btn btn-warning"
                >
                    <i class="bi bi-search me-1"></i>
                    Explore Recipes
                </a>

            </div>

        </div>
    `;
}

// Display Day Card

function createDayCard(day, meals) {
  const dayColumn = document.createElement("div");

  dayColumn.className = "col";

  const mealsHTML =
    meals.length > 0
      ? meals
          .map(
            (meal) => `

            <div class="card border-0 shadow-sm rounded-4 mb-3 overflow-hidden">

                <img
                    src="${meal.strMealThumb}"
                    class="card-img-top"
                    alt="${meal.strMeal}"
                >

                <div class="card-body p-3">

                    <h5 class="card-title fw-semibold">
                        ${meal.strMeal}
                    </h5>


                    <div class="d-flex gap-2 mt-3">

                        <a
                            href="recipe-details.html?id=${meal.idMeal}"
                            class="btn btn-warning btn-sm flex-grow-1"
                        >
                            View
                            <i class="bi bi-arrow-right ms-1"></i>
                        </a>


                        <button
                            type="button"
                            class="btn btn-outline-danger btn-sm remove-planner-btn"
                            data-day="${day}"
                            data-meal-id="${meal.idMeal}"
                            aria-label="Remove ${meal.strMeal} from ${day}"
                        >
                            <i class="bi bi-trash"></i>
                        </button>

                    </div>

                </div>

            </div>

        `,
          )
          .join("")
      : `

            <div class="text-center py-4">

                <i class="bi bi-calendar-plus fs-2 text-secondary"></i>

                <p class="text-secondary small mt-2 mb-0">
                    No meals planned
                </p>

            </div>

        `;

  dayColumn.innerHTML = `

        <div class="card border-0 shadow-sm rounded-4 h-100">

            <div class="card-header bg-warning bg-opacity-10 border-0 p-3">

                <h2 class="h5 fw-bold mb-0">

                    <i class="bi bi-calendar-day me-2"></i>

                    ${day}

                </h2>

            </div>


            <div class="card-body">

                ${mealsHTML}

            </div>

        </div>

    `;

  return dayColumn;
}

// ========================================
// Remove Meal From Planner
// ========================================

function removeMealFromPlanner(day, mealId) {
  const planner = getPlannerData();

  if (!planner[day]) {
    return;
  }

  planner[day] = planner[day].filter((id) => String(id) !== String(mealId));

  if (planner[day].length === 0) {
    delete planner[day];
  }

  savePlannerData(planner);

  loadPlanner();
}

// ========================================
// Setup Remove Buttons
// ========================================

function setupRemoveButtons() {
  const buttons = document.querySelectorAll(".remove-planner-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const day = button.dataset.day;

      const mealId = button.dataset.mealId;

      removeMealFromPlanner(day, mealId);
    });
  });
}

// Load Planner

async function loadPlanner() {
  if (!plannerContainer) return;

  const planner = getPlannerData();

  const allMealIds = Object.values(planner)
    .flat()
    .map((id) => String(id));

  if (allMealIds.length === 0) {
    displayEmptyPlanner();

    return;
  }

  displayPlannerLoading();

  try {
    const uniqueMealIds = [...new Set(allMealIds)];

    const mealResults = await Promise.all(
      uniqueMealIds.map((id) => getMealById(id)),
    );

    const mealsMap = new Map();

    mealResults
      .filter((meal) => meal !== null)
      .forEach((meal) => {
        mealsMap.set(String(meal.idMeal), meal);
      });

    plannerContainer.innerHTML = "";

    DAYS.forEach((day) => {
      const dayMealIds = planner[day] || [];

      const dayMeals = dayMealIds

        .map((id) => mealsMap.get(String(id)))

        .filter((meal) => meal);

      const dayCard = createDayCard(day, dayMeals);

      plannerContainer.appendChild(dayCard);
    });

    setupRemoveButtons();
  } catch (error) {
    console.error("Error loading meal planner:", error);

    plannerContainer.innerHTML = `
            <div class="col-12">

                <div
                    class="alert alert-danger text-center"
                    role="alert"
                >

                    <i class="bi bi-exclamation-triangle me-2"></i>

                    Failed to load your meal planner.
                    Please try again later.

                </div>

            </div>
        `;
  }
}

// ========================================
// Start
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  loadPlanner();
});
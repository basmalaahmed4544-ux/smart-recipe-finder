const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

// Search meals by name
async function searchMeals(name) {
  const response = await fetch(
    `${BASE_URL}/search.php?s=${encodeURIComponent(name)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch meals");
  }

  const data = await response.json();

  return data.meals || [];
}

// Get meal details
async function getMealById(id) {
  const response = await fetch(
    `${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch meal details");
  }

  const data = await response.json();

  return data.meals ? data.meals[0] : null;
}

// Get categories
async function getCategories() {
  const response = await fetch(`${BASE_URL}/categories.php`);

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  const data = await response.json();

  return data.categories || [];
}

// Get meals by category
async function getMealsByCategory(category) {
  const response = await fetch(
    `${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch meals by category");
  }

  const data = await response.json();

  return data.meals || [];
}

// Get meals by ingredient
async function getMealsByIngredient(ingredient) {
  const response = await fetch(
    `${BASE_URL}/filter.php?i=${encodeURIComponent(ingredient)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch meals by ingredient");
  }

  const data = await response.json();

  return data.meals || [];
}

// Get random meal
async function getRandomMeal() {
  const response = await fetch(`${BASE_URL}/random.php`);

  if (!response.ok) {
    throw new Error("Failed to fetch random meal");
  }

  const data = await response.json();

  return data.meals ? data.meals[0] : null;
}

// Get areas
async function getAreas() {
  const response = await fetch(`${BASE_URL}/list.php?a=list`);

  if (!response.ok) {
    throw new Error("Failed to fetch areas");
  }

  const data = await response.json();

  return data.meals || [];
}

// Get ingredients
async function getIngredients() {
  const response = await fetch(`${BASE_URL}/list.php?i=list`);

  if (!response.ok) {
    throw new Error("Failed to fetch ingredients");
  }

  const data = await response.json();

  return data.meals || [];
}
const categoriesContainer =
  document.getElementById("categories-container");

function displayCategories(categories) {
  if (!categoriesContainer) return;

  categoriesContainer.innerHTML = "";

  categories.forEach((category) => {
    const categoryCard = document.createElement("div");

    categoryCard.className = "col";

    const description =
      category.strCategoryDescription
        ? category.strCategoryDescription.substring(0, 100) + "..."
        : "Discover delicious recipes from this category.";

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

          <p class="card-text text-secondary small mb-4">
            ${description}
          </p>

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

async function loadCategories() {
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

document.addEventListener("DOMContentLoaded", () => {
  loadCategories();
});
function loadNavbar() {
  const navbarContainer = document.getElementById("navbar");

  if (!navbarContainer) return;

  navbarContainer.innerHTML = `
    <nav class="navbar navbar-expand-lg bg-white shadow-sm sticky-top">

      <div class="container">

        <a
          class="navbar-brand fw-bold d-flex align-items-center gap-2"
          href="index.html"
        >
          <i class="bi bi-egg-fried text-warning fs-4"></i>
          <span>Smart Recipe Finder</span>
        </a>

        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="mainNavbar">

          <ul class="navbar-nav ms-auto align-items-lg-center">

            <li class="nav-item">
              <a class="nav-link" href="index.html">
                Home
              </a>
            </li>

            <li class="nav-item">
              <a class="nav-link" href="categories.html">
                Categories
              </a>
            </li>

            <li class="nav-item">
              <a class="nav-link" href="search.html">
                <i class="bi bi-search me-1"></i>
                Search
              </a>
            </li>

            <li class="nav-item">
              <a class="nav-link" href="favorites.html">
                <i class="bi bi-heart me-1"></i>
                Favorites
              </a>
            </li>

            <li class="nav-item">
              <a class="nav-link" href="meal-planner.html">
                <i class="bi bi-calendar3 me-1"></i>
                Meal Planner
              </a>
            </li>

          </ul>

        </div>

      </div>

    </nav>
  `;
}

function setActiveNavbarLink() {
  let currentPage = window.location.pathname.split("/").pop();

  if (!currentPage) {
    currentPage = "index.html";
  }

  document.querySelectorAll(".navbar .nav-link").forEach((link) => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
}

function loadFooter() {
  const footerContainer = document.getElementById("footer");

  if (!footerContainer) return;

  footerContainer.innerHTML = `
    <footer class="bg-dark text-light pt-5 pb-3 mt-5">

      <div class="container">

        <div class="row g-4">

          <div class="col-lg-4 col-md-6">

            <a
              href="index.html"
              class="text-white d-inline-flex align-items-center gap-2 mb-3"
            >
              <i class="bi bi-egg-fried text-warning fs-3"></i>

              <span class="fs-4 fw-bold">
                Smart Recipe Finder
              </span>
            </a>

            <p class="text-white-50">
              Discover delicious recipes, explore new cuisines,
              and plan your meals with ease.
            </p>

          </div>

          <div class="col-lg-2 col-md-6">

            <h5 class="fw-semibold mb-3">
              Quick Links
            </h5>

            <ul class="list-unstyled">

              <li class="mb-2">
                <a href="index.html" class="text-white-50">
                  Home
                </a>
              </li>

              <li class="mb-2">
                <a href="categories.html" class="text-white-50">
                  Categories
                </a>
              </li>

              <li class="mb-2">
                <a href="search.html" class="text-white-50">
                  Search
                </a>
              </li>

              <li class="mb-2">
                <a href="favorites.html" class="text-white-50">
                  Favorites
                </a>
              </li>

              <li>
                <a href="meal-planner.html" class="text-white-50">
                  Meal Planner
                </a>
              </li>

            </ul>

          </div>

          <div class="col-lg-3 col-md-6">

            <h5 class="fw-semibold mb-3">
              Explore
            </h5>

            <ul class="list-unstyled">

              <li class="mb-2">
                <a href="categories.html" class="text-white-50">
                  Popular Categories
                </a>
              </li>

              <li class="mb-2">
                <a href="search.html" class="text-white-50">
                  Find Recipes
                </a>
              </li>

              <li>
                <a href="index.html" class="text-white-50">
                  Random Meal
                </a>
              </li>

            </ul>

          </div>

          <div class="col-lg-3 col-md-6">

            <h5 class="fw-semibold mb-3">
              Follow Us
            </h5>

            <p class="text-white-50">
              Follow us for more recipes and cooking inspiration.
            </p>

            <div class="d-flex gap-3">

              <a href="#" class="text-white fs-4" aria-label="Facebook">
                <i class="bi bi-facebook"></i>
              </a>

              <a href="#" class="text-white fs-4" aria-label="Instagram">
                <i class="bi bi-instagram"></i>
              </a>

              <a href="#" class="text-white fs-4" aria-label="YouTube">
                <i class="bi bi-youtube"></i>
              </a>

              <a href="#" class="text-white fs-4" aria-label="GitHub">
                <i class="bi bi-github"></i>
              </a>

            </div>

          </div>

        </div>

        <hr class="border-secondary my-4">

        <div class="text-center">

          <p class="text-white-50 mb-0">
            &copy; 2026 Smart Recipe Finder.
            All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  loadNavbar();
  loadFooter();
  setActiveNavbarLink();
});
const API_KEY = "30c47c0c3d8b252e091764d269cb20ba";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

let currentPage = 1;
let totalPages = 1;

async function getTrendingMovies(page = 1) {
  try {
    const res = await fetch(
      `${BASE_URL}/trending/movie/week?api_key=${API_KEY}&page=${page}`
    );
    const data = await res.json();

    totalPages = data.total_pages;
    displayMovies(data.results);

    // Pick one movie as recommended
    if (page === 1 && data.results.length > 0) {
      displayRecommended(data.results[0]);
    }

    setupPagination(data.page, totalPages);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

function displayMovies(movies) {
  const container = document.getElementById("trending-container");
  container.textContent = ""; // Clear safely

  movies.forEach((movie) => {
    const col = document.createElement("div");
    col.classList.add("col-6", "col-md-3", "mb-4");

    const card = document.createElement("div");
    card.classList.add("card", "h-100", "bg-dark", "text-white");

    const img = document.createElement("img");
    img.src = IMG_URL + movie.poster_path;
    img.alt = movie.title;
    img.classList.add("card-img-top");

    const body = document.createElement("div");
    body.classList.add("card-body");

    const title = document.createElement("h6");
    title.classList.add("card-title");
    title.textContent = movie.title;

    const text = document.createElement("p");
    text.classList.add("card-text");
    text.textContent = `${
      movie.release_date?.split("-")[0] || "N/A"
    } • ⭐ ${movie.vote_average.toFixed(1)}`;

    const watchBtn = document.createElement("button");
    watchBtn.classList.add("btn", "btn-outline-primary", "mt-2");
    watchBtn.textContent = "Watch";
    watchBtn.addEventListener("click", () => {
      window.location.href = `details.html?id=${movie.id}`;
    });

    body.appendChild(title);
    body.appendChild(text);
    body.appendChild(watchBtn);

    card.appendChild(img);
    card.appendChild(body);
    col.appendChild(card);
    container.appendChild(col);
  });
}

function displayRecommended(movie) {
  const container = document.getElementById("recommended");
  container.textContent = "";
  container.classList.add(
    "text-white",
    "p-3",
    "mb-4",
    "d-flex",
    "justify-content-center",
    "align-items-center",
    "pt-5",
    "recommended",
    "flex-wrap"
  );

  const colImg = document.createElement("div");
  colImg.classList.add("col-md-6", "col-sm-12", "text-center");

  const img = document.createElement("img");
  img.src = IMG_URL + movie.poster_path;
  img.alt = movie.title;
  img.classList.add("img-fluid", "rounded", "w-75");
  colImg.appendChild(img);

  const colInfo = document.createElement("div");
  colInfo.classList.add(
    "col-md-6",
    "col-sm-9",
    "col-9",
    "pe-5",
    "d-flex",
    "flex-column",
    "align-items-start",
    "justify-content-center",
    "gap-3",
    "mb-4"
  );

  const title = document.createElement("h4");
  title.textContent = movie.title;
  title.classList.add("fs-1", "title");

  const desc = document.createElement("p");
  desc.textContent = movie.overview || "No description available.";
  desc.classList.add("fs-5", "desc");

  const watchBtn = document.createElement("button");
  watchBtn.classList.add("btn", "btn-outline-light", "btn-lg", "px-4", "py-2");
  watchBtn.textContent = "Watch Now";
  watchBtn.addEventListener("click", () => {
    window.location.href = `details.html?id=${movie.id}`;
  });

  colInfo.append(title, desc, watchBtn);
  container.append(colInfo, colImg);
}

function setupPagination(page, totalPages) {
  const pagination = document.getElementById("pagination");
  pagination.textContent = "";

  // Prev
  const prevItem = document.createElement("li");
  prevItem.classList.add("page-item");
  if (page === 1) prevItem.classList.add("disabled");

  const prevLink = document.createElement("a");
  prevLink.classList.add("page-link");
  prevLink.textContent = "Previous";
  prevLink.href = "#trending";
  prevLink.addEventListener("click", () => {
    if (page > 1) {
      currentPage--;
      getTrendingMovies(currentPage);
    }
  });
  prevItem.appendChild(prevLink);
  pagination.appendChild(prevItem);

  // Page numbers
  let start = Math.max(1, page - 2);
  let end = Math.min(totalPages, page + 2);

  for (let i = start; i <= end; i++) {
    const pageItem = document.createElement("li");
    pageItem.classList.add("page-item");
    if (i === page) pageItem.classList.add("active");

    const link = document.createElement("a");
    link.classList.add("page-link");
    link.textContent = i;
    link.href = "#trending";
    link.addEventListener("click", () => {
      currentPage = i;
      getTrendingMovies(currentPage);
    });

    pageItem.appendChild(link);
    pagination.appendChild(pageItem);
  }

  // Next
  const nextItem = document.createElement("li");
  nextItem.classList.add("page-item");
  if (page === totalPages) nextItem.classList.add("disabled");

  const nextLink = document.createElement("a");
  nextLink.classList.add("page-link");
  nextLink.textContent = "Next";
  nextLink.href = "#trending";
  nextLink.addEventListener("click", () => {
    if (page < totalPages) {
      currentPage++;
      getTrendingMovies(currentPage);
    }
  });
  nextItem.appendChild(nextLink);
  pagination.appendChild(nextItem);
}

// Start
getTrendingMovies(currentPage);

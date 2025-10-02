const API_KEY = "30c47c0c3d8b252e091764d269cb20ba";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

async function getMovieDetails() {
  const params = new URLSearchParams(window.location.search);
  const movieId = params.get("id");

  if (!movieId) {
    document.getElementById("movie-details").textContent = "Movie not found.";
    return;
  }

  try {
    const res = await fetch(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&append_to_response=videos`);
    const data = await res.json();
    displayMovieDetails(data);
  } catch (error) {
    console.error("Error fetching movie details:", error);
  }
}

function displayMovieDetails(movie) {
  const container = document.getElementById("movie-details");
  container.textContent = "";

  const row = document.createElement("div");
  row.classList.add("row", "align-items-center");

  const imgCol = document.createElement("div");
  imgCol.classList.add("col-md-4", "mb-3");

  const img = document.createElement("img");
  img.src = IMG_URL + movie.poster_path;
  img.alt = movie.title;
  img.classList.add("img-fluid", "rounded");
  imgCol.appendChild(img);

  const detailsCol = document.createElement("div");
  detailsCol.classList.add("col-md-8");

  const title = document.createElement("h2");
  title.textContent = movie.title;

  const info = document.createElement("p");
  info.textContent = `${movie.release_date?.split("-")[0] || "N/A"} • ⭐ ${movie.vote_average.toFixed(1)}`;

  const overview = document.createElement("p");
  overview.textContent = movie.overview || "No description available.";

  detailsCol.appendChild(title);
  detailsCol.appendChild(info);
  detailsCol.appendChild(overview);

  // Trailer
  if (movie.videos && movie.videos.results.length > 0) {
    const trailer = movie.videos.results.find(v => v.type === "Trailer" && v.site === "YouTube");
    if (trailer) {
      const iframe = document.createElement("iframe");
      iframe.width = "100%";
      iframe.height = "400";
      iframe.src = `https://www.youtube.com/embed/${trailer.key}`;
      iframe.setAttribute("allowfullscreen", true);
      iframe.classList.add("mt-3");
      detailsCol.appendChild(iframe);
    }
  }

  // Back Button
  const backBtn = document.createElement("a");
  backBtn.href = "index.html";
  backBtn.textContent = "Back to Home";
  backBtn.classList.add("btn", "btn-outline-light", "mt-2");

  detailsCol.appendChild(backBtn);

  row.appendChild(imgCol);
  row.appendChild(detailsCol);
  container.appendChild(row);
}

getMovieDetails();

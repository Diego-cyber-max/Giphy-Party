const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const container = document.getElementById("gifContainer");
const clearBtn = document.getElementById("clearBtn");

const API_KEY = "MhAodEJIJxQMxW9XqxKjyXfNYdLoOIym";

// SEARCH FUNCTION
async function searchGifs(searchTerm) {
  try {
    const response = await axios.get(
      `http://api.giphy.com/v1/gifs/search`,
      {
        params: {
          api_key: API_KEY,
          q: searchTerm,
          limit: 10
        }
      }
    );

    console.log(response);

    const gifs = response.data.data;

    gifs.forEach(gif => {
      const img = document.createElement("img");

      // downsized GIF URL
      img.src = gif.images.downsized.url;

      container.appendChild(img);
    });

  } catch (error) {
    console.error("Error fetching GIFs:", error);
  }
}

// FORM SUBMIT
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const searchTerm = input.value.trim();
  if (searchTerm !== "") {
    searchGifs(searchTerm);
  }

  input.value = "";
});

// CLEAR BUTTON
clearBtn.addEventListener("click", function () {
  container.innerHTML = "";
});
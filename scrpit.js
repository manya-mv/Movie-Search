const container = document.getElementsByClassName("info");
const img = document.getElementsByClassName("img");

async function test2() {
  const input = document.getElementById("searchInput");
  const name = input.value;

  const response = await fetch(`https://www.omdbapi.com/?apikey=ee66f176&t=${name}`);
  const data = await response.json();


  container[0].innerHTML = `
    <h1>${data.Title}</h1>
    <p>Year: ${data.Year}</p>
    <p>Genre: ${data.Genre}</p>
    <p>Director: ${data.Director}</p>
    <p>IMDb Rating: ${data.imdbRating}</p>
    <p>${data.Plot}</p>
  `;

  img[0].innerHTML = `
    <img src="${data.Poster}" alt="${data.Title}">
  `;
}
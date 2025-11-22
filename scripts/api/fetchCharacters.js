//this file contains the function to fetch characters from the Star Wars API (SWAPI). It makes an asynchronous request to the API endpoint for people and returns an array of character objects. The function also includes error handling to catch any issues that may arise during the fetch process.
export async function fetchCharacters() {
  try {
    const response = await fetch("https://swapi.dev/api/people/");
    const data = await response.json();
    console.log("SWAPI Characters:", data.results);

    return data.results; // array of character objects
  } catch (error) {
    console.error("Error fetching characters:", error);
    return [];
  }
}
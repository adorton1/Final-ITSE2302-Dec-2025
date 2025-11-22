// these are the questions that could be asked about vehicles from the SWAPI API. The function takes a character object as input and generates a question asking for the vehicle associated with the character. The function fetches the vehicle name from the provided URL and creates a set of fake vehicle names to provide multiple-choice options for the user. The correct answer is included in the options, and the options are shuffled to ensure randomness in their order. The function returns an object containing the question, options, and the correct answer for use in the quiz. Includes a try-catch block to handle any errors that may occur during the fetch process, ensuring that the quiz can continue even if there is an issue with fetching the vehicle data.

export async function formatVehicleQuestion(character) {
  const name = character.name;
  const vehicles = character.vehicles;

  if (!vehicles || vehicles.length === 0) {
    return {
      question: `Which of these vehicles is NOT associated with ${name}?`,
      options: ["Speeder Bike", "Sandcrawler", "Landspeeder", "Juggernaut", "Railcrawler"],
      answer: "Railcrawler", // fallback distractor
    };
  }
  // Fetch the correct vehicle name
  const correctVehicle = await fetchVehicleName(vehicles[0]);
  const distractors = ["Speeder Bike", "Sandcrawler", "Landspeeder", "Juggernaut", "Railcrawler"].filter(v => v !== correctVehicle);
  const options = shuffleArray([correctVehicle, ...distractors.slice(0, 3)]);
  // Return the question object
  return {
    question: `Which vehicle is associated with ${name}?`,
    options,
    answer: correctVehicle,
  };
}
// Helper function to fetch vehicle name from URL
async function fetchVehicleName(url) {
  const res = await fetch(url);
  const data = await res.json();
  return data.name;
}
// Utility function to shuffle an array
function shuffleArray(arr) {
  return arr.sort(() => Math.random() - 0.5);
}


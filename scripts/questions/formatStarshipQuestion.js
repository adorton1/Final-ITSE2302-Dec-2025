// This file contains the function to format the starship question for the quiz. It takes a character object as input and generates a question asking for the starship associated with the character. The function fetches the starship name from the provided URL and creates a set of fake starship names to provide multiple-choice options for the user. The correct answer is included in the options, and the options are shuffled to ensure randomness in their order. The function returns an object containing the question, options, and the correct answer for use in the quiz. Includes a try-catch block to handle any errors that may occur during the fetch process, ensuring that the quiz can continue even if there is an issue with fetching the starship data.
import { shuffle } from '../utils/shuffle.js';

export async function formatStarshipQuestion(character) {
  try {
    const starshipUrl = character.starships[0];

    if (!starshipUrl) {
      // Fallback if no starship
      return {
        question: `Which starship is associated with ${character.name}?`,
        options: ["Millennium Falcon", "X-wing", "Slave I", "TIE Fighter"],
        answer: "TIE Fighter"
      };
    }

    const response = await fetch(starshipUrl);
    const data = await response.json();
    const correctAnswer = data.name;

    const fakeStarships = [
      "Millennium Falcon",
      "X-wing",
      "Ghost VCX-100",
      "Hammerhead Corvette",
      "TIE Fighter",
      "Star Destroyer",
      "Jedi Interceptor"
    ];
    const options = shuffle([
      correctAnswer,
      ...shuffle(fakeStarships.filter(s => s !== correctAnswer)).slice(0, 3)
    ]);

    return {
      question: `Which starship is associated with ${character.name}?`,
      options: options,
      answer: correctAnswer
    };
  } catch (error) {
    console.error("Error fetching starship:", error);
    return null;
  }
}

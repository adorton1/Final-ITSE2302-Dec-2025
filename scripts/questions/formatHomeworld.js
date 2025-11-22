// This file contains the function to format the homeworld question for the quiz. It takes a character object as input and generates a question asking for the character's homeworld. The function fetches the homeworld name from the provided URL and creates a set of fake planet names to provide multiple-choice options for the user. The correct answer is included in the options, and the options are shuffled to ensure randomness in their order. The function returns an object containing the question, options, and the correct answer for use in the quiz. Includes a try-catch block to handle any errors that may occur during the fetch process, ensuring that the quiz can continue even if there is an issue with fetching the homeworld data.
import { shuffle } from '../utils/shuffle.js';

export async function formatHomeworldQuestion(character) {
  try {
    // Fetch the homeworld name from the URL
    const response = await fetch(character.homeworld);
    const data = await response.json();
    const correctAnswer = data.name;

    // Generate 3 fake planet names
    const fakePlanets = ["Tatooine", "Naboo", "Hoth", "Dagobah", "Endor", "Kamino"];
    const options = shuffle([
      correctAnswer,
      ...shuffle(fakePlanets.filter(p => p !== correctAnswer)).slice(0, 3)
    ]);

    return {
      question: `What is ${character.name}'s homeworld?`,
      options: options,
      answer: correctAnswer
    };
  } catch (error) {
    console.error("Error fetching homeworld:", error);
    return null;
  }
}

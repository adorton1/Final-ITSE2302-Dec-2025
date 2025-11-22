// This file contains the function to format the film question for the quiz. It takes a character object as input and generates a question asking for the film in which the character first appeared. The function fetches the film title from the provided URL and creates a set of fake film titles to provide multiple-choice options for the user. The correct answer is included in the options, and the options are shuffled to ensure randomness in their order.
import { shuffle } from '../utils/shuffle.js';
export async function formatFilmQuestion(character) {
  try {
    // Step 1: Get the first film URL
    const filmUrl = character.films[0];

    // Step 2: Fetch the film title
    const response = await fetch(filmUrl);
    const data = await response.json();
    const correctAnswer = data.title;

    // Step 3: Create 3 fake film titles
    const fakeTitles = [
      "The Phantom Menace",
      "Attack of the Clones",
      "Revenge of the Sith",
      "A New Hope",
      "The Empire Strikes Back",
      "Return of the Jedi"
    ];
    const options = shuffle([
      correctAnswer,
      ...shuffle(fakeTitles.filter(t => t !== correctAnswer)).slice(0, 3)
    ]);

    // Step 4: Return the question object
    return {
      question: `Which film did ${character.name} first appear in?`,
      options: options,
      answer: correctAnswer
    };
  } catch (error) {
    console.error("Error fetching film:", error);
    return null;
  }
}
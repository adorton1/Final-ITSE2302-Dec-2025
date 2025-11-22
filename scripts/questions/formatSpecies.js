// This file contains the function to format the species question for the quiz. It takes a character object as input and generates a question asking for the character's species. The function fetches the species name from the provided URL and creates a set of fake species names to provide multiple-choice options for the user. The correct answer is included in the options, and the options are shuffled to ensure randomness in their order. The function returns an object containing the question, options, and the correct answer for use in the quiz. Includes a try-catch block to handle any errors that may occur during the fetch process, ensuring that the quiz can continue even if there is an issue with fetching the species data.
import { shuffle } from '../utils/shuffle.js';

export async function formatSpeciesQuestion(character) {
  try {
    // Step 1: Get the species URL (hint: it's an array)
    const speciesUrl = character.species[0];
    if (!speciesUrl) {
      // Fallback if species is missing
      return {
        question: `What species is ${character.name}?`,
        options: ["Human", "Droid", "Wookiee", "Twi'lek"],
        answer: "Human"
      };
    }


    // Step 2: Fetch the species name
    const response = await fetch(speciesUrl);
    const data = await response.json();
    const correctAnswer = data.name;

    // Step 3: Create 3 fake species names
    const fakeSpecies = ["Human", "Droid", "Twi'lek", "Rodian", "Mon Calamari"];
    const options = shuffle([
      correctAnswer,
      ...shuffle(fakeSpecies.filter(s => s !== correctAnswer)).slice(0, 3)
    ]);

    // Step 4: Return the question object
    return {
      question: `What species is ${character.name}?`,
      options: options,
      answer: correctAnswer
    };
  } catch (error) {
    console.error("Error fetching species:", error);
    return null;
  }
}

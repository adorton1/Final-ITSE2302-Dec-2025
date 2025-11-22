// This file contains the function to format the birth year question for the quiz. It takes a character object as input and generates a question asking for the character's birth year. The function also creates a set of fake answers to provide multiple-choice options for the user. The correct answer is included in the options, and the options are shuffled to ensure randomness in their order.  Includes a while loop to ensure that the fake answers are unique and do not include the correct answer. The function returns an object containing the question, options, and the correct answer for use in the quiz.
import { shuffle } from '../utils/shuffle.js';

export function formatBirthYearQuestion(character) {
  const correctAnswer = character.birth_year;

  const fakeAnswers = new Set();
  while (fakeAnswers.size < 3) {
    const randomYear = `${Math.floor(Math.random() * 100)}BBY`;
    if (randomYear !== correctAnswer) {
      fakeAnswers.add(randomYear);
    }
  }

  const options = shuffle([correctAnswer, ...fakeAnswers]);

  return {
    question: `What is ${character.name}'s birth year?`,
    options: options,
    answer: correctAnswer
  };
}
// shuffle.js contains a function to shuffle an array. This function takes an array as input and returns a new array with the elements in random order. The shuffle is achieved using the sort method with a random comparator, which randomly sorts the elements of the array. This function is used in various question formatting files to ensure that the options for multiple-choice questions are presented in a random order each time the quiz is taken.
export function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}
/*
Task:
  Write a function that returns a "shuffled" version of an integer...
  Shuffle?
  (    puzzle!    )
...with your method deduced from the rules, examples, and tests.

Input:
  A non-zero positive integer n.
Output:
  A different non-negative integer,
  being a fair random choice of one of the possible shufflings of the given input n
  (if any exist),
  otherwise 0.

Singularity:
  An integer cannot shuffle into itself.

Duality:
  Some pairs of integers can shuffle from one into the other interchangeably.
  Other pairs can only shuffle from one of the numbers into the other number.

Multiplicity:
  integers can generally be shuffled in multiple ways
  possibly an integer could be shuffled only one way
  for shuffling some integers there are no ways at all

Functionality:
  As opposed to simply returning any valid shuffled version of an integer,
  the function must evenly return all possible outputs for the given input
  with approximate equal frequency at a minimum confidence of 97.5%.

Examples:
  1 cannot be shuffled
  2 can only be shuffled into 1
  3 cannot be shuffled
  4 can be shuffled into 1 or 2
  5 can be shuffled into 3 or 6
  6 can be shuffled into 3 or 5
  7 cannot be shuffled
  8 can be shuffled into 1, 2, or 4
  9 can be shuffled into 3, 5, 6, 10, or 12
*/


// Solution

function shuffint(n) {
  function shuffleArray(array) {
      for (let i = array.length - 1; i >= 0; i--) {
          const j = parseInt(Math.random() * (i + 1));
          [array[i], array[j]] = [array[j], array[i]];
      }
      return array;
  }

  const bin = n.toString(2);

  let bits = [...bin];
  const ones = bits.filter(v => v === "1").length;
  if (ones === 0 || ones === bin.length) return 0;

  while (bits.join("") === bin) {
      bits = shuffleArray(bits);
  }

  return parseInt(bits.join(""), 2);
}

// or

function shuffint(n) {
  let binary = [...n.toString(2)];
  if (binary.every(digit => digit == '1')) {
    return 0;
  }
  let result = n;
  while (result == n) {
    let shuffled = binary.sort((a, b) => Math.random() - .5);
    result = parseInt(shuffled.join(''), 2);
  }
  return result;
}
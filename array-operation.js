/**
 * Objective: Write a function to give me the sum of all numbers in an array
 *
 */

function arraySum(array1) {
  let sum = 0;
  for (let arrays of array1) {
    sum = sum + arrays;
    // don't use return here...
  }
  return sum;
}

console.log(arraySum([12, 12, 34, 34]));

/**
 * Return all the even numbers of an array
 *
 */

function even_odd(array2) {
  let new_container = [];
  for (const arr of array2) {
    if (arr % 2 == 0) {
      new_container.push(arr);
    }
  }
  return new_container;
}

console.log("the even numbers are: ", even_odd([2, 3, 4, 5, 6]));

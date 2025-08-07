/**
 * for a given string tell me whether it has even number of characters or not
 */

function stringEven_Odd(str) {
  if (str.length % 2 === 0) {
    return `the characters are even`;
  }
  return `the characters are odd`;
}

console.log(stringEven_Odd("nakibu"));

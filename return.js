function add(price1, price2) {
  const total = price1 + price2;
  return total;
}

const adds = add(23, 23);
console.log(adds);

function isOdd(number) {
  if (number % 2 === 1) {
    return true;
  }
  return false;
}
console.log(isOdd(10));
console.log(isOdd(11));

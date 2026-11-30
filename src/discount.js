function calculateDiscount(price, discountPercentage) {
  return price * (1 - discountPercentage / 100);
}

console.log(calculateDiscount(100, 20));

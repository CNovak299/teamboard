function calculate(price: number, discountPercentage: number): number {
  return price * (1 - discountPercentage / 100);
}

console.log(calculate(100, 20));

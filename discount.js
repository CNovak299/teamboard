"use strict";
function calculate(price, discountPercentage) {
    return price * (1 - discountPercentage / 100);
}
console.log(calculate(100, 20));

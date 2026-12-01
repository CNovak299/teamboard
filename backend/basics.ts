let text = "Hello, TeamBoard!";
let number = 42;
let isActive = true;
let items = ["apple", "banana", "cherry"];

console.log(text);
console.log(number);
console.log(isActive);
console.log(items);

number = 123;

let un: unknown;
un = "hello";
if (typeof un === "string") {
  un = "UpperCase".toUpperCase();
}

var p1 = {
  name: "Alice",
  age: 30,
  email: "alice@example.com",
};
var p2 = {
  name: "Bob",
  age: 25,
};
var p3 = {
  name: "Charlie",
  age: 40,
  email: "charlie@example.com",
};
function greet(person) {
  console.log("Name: ".concat(person.name));
  console.log("Age: ".concat(person.age));
  if (person.email) {
    console.log("Email: ".concat(person.email));
  }
}
console.log(greet(p1));
greet(p1);
greet(p2);
greet(p3);

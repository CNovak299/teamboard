interface Person {
  name: string;
  age: number;
  email?: string;
}

const p1: Person = {
  name: "Alice",
  age: 30,
  email: "alice@example.com",
};

const p2: Person = {
  name: "Bob",
  age: 25,
};

const p3: Person = {
  name: "Charlie",
  age: 40,
  email: "charlie@example.com",
};

function greet(person: Person) {
  console.log(`Name: ${person.name}`);
  console.log(`Age: ${person.age}`);
  if (person.email) {
    console.log(`Email: ${person.email}`);
  }
}

greet(p1);
greet(p2);
greet(p3);

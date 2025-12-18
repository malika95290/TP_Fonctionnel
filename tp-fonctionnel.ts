// Partie 1

let counter = 0;

// Exercice 1.1
function add(a: number, b: number): number {
  return a + b;
}

// Exercice 1.2
function increment(): number {
  counter++;
  return counter;
}

// Réponses:
// add est prévisible car: pas d'effet de bord, dépend uniquement de (a,b), même entrée => même sortie.
// increment n'est pas prévisible car: dépend d'un état externe (counter) qui change au fil du temps.

console.log("EX1 add(2,3):", add(2, 3));
console.log("EX1 add(2,3) encore:", add(2, 3));

console.log("EX1 increment():", increment());
console.log("EX1 increment() encore:", increment());

// Partie 2

type Student = { 
    name: string; 
    grade: number 
};

const student: Student = { 
    name: "Léo", 
    grade: 14 
};

// Exercice 2
function updateGrade(s: Student, newGrade: number): Student {
  return { ...s, grade: newGrade };
}

const updatedStudent = updateGrade(student, 18);

console.log("EX2 student original:", student); 
console.log("EX2 student updated:", updatedStudent);

// Exercice 3
function applyNTimes(f: (x: number) => number, n: number, x: number): number {
  let result = x;
  for (let i = 0; i < n; i++) {
    result = f(result);
  }
  return result;
}

const double = (x: number) => x * 2;
console.log("EX3 applyNTimes(double,3,1):", applyNTimes(double, 3, 1)); // 8

// Partie 4

const numbers = [1, 2, 3, 4, 5, 6];

// Exercice 4.1 
const result41 = numbers
  .filter((x) => x % 2 === 0)
  .map((x) => x * 2)
  .reduce((acc, x) => acc + x, 0);

console.log("Ex4.1 résultat:", result41); 

// Exercice 4.2 
function sum(xs: number[]): number {
  return xs.reduce((acc, x) => acc + x, 0);
}

function average(xs: number[]): number {
  return xs.length === 0 ? 0 : sum(xs) / xs.length;
}

function product(xs: number[]): number {
  return xs.reduce((acc, x) => acc * x, 1);
}

console.log("Ex4.2 sum(numbers):", sum(numbers));
console.log("Ex4.2 average(numbers):", average(numbers));
console.log("Ex4.2 product([1,2,3,4]):", product([1, 2, 3, 4]));

// Partie 5

type SimpleUser = { name: string; age: number };

const users: SimpleUser[] = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];

// Exercice 5.1
const firstAdult = users.find((u) => u.age >= 18);
console.log("Ex5.1 premier majeur:", firstAdult);

// Exercice 5.2 
const hasMinor = users.some((u) => u.age < 18);
const allOver10 = users.every((u) => u.age > 10);

console.log("Ex5.2 au moins un mineur:", hasMinor); // true
console.log("Ex5.2 tous > 10 ans:", allOver10); // true

// Exercice 5.3
const names = users.map((u) => u.name);
console.log('Ex5.3 includes("Alice"):', names.includes("Alice")); // true
console.log('Ex5.3 includes("Eve"):', names.includes("Eve")); // false

// Exercice 5.4
type UserWithHobbies = { name: string; hobbies: string[] };

const usersWithHobbies: UserWithHobbies[] = [
  { name: "Alice", hobbies: ["climbing", "yoga"] },
  { name: "Bob", hobbies: ["gaming"] },
  { name: "Charlie", hobbies: ["reading", "hiking"] },
];

const allHobbies = usersWithHobbies.flatMap((u) => u.hobbies);
console.log("Ex5.4 hobbies (liste unique):", allHobbies);

// Exercice 5.5 
const sortedByAgeAsc = [...users].sort((a, b) => a.age - b.age); // copie + tri
const twoYoungest = sortedByAgeAsc.slice(0, 2);

console.log("Ex5.5 users original (inchangé):", users);
console.log("Ex5.5 trié âge croissant:", sortedByAgeAsc);
console.log("Ex5.5 2 plus jeunes:", twoYoungest);

// Bonus 

type User = { name: string; age: number; country: string };

const data: User[] = [
  { name: "Alice", age: 25, country: "France" },
  { name: "Bob", age: 15, country: "France" },
  { name: "Charlie", age: 30, country: "Spain" },
  { name: "Diana", age: 22, country: "France" },
];

// 1) adultes français
const frenchAdults = data.filter((u) => u.country === "France" && u.age >= 18);

// 2) extraire leurs noms (on gardera aussi l'âge pour trier correctement ensuite)
const frenchAdultsOnly = frenchAdults.map((u) => ({ name: u.name, age: u.age }));

// 3) trier par âge décroissant (sans muter)
const frenchAdultsSortedDesc = [...frenchAdultsOnly].sort((a, b) => b.age - a.age);

// 4) moyenne d’âge
const avgAgeFrenchAdults =
  frenchAdultsSortedDesc.length === 0
    ? 0
    : frenchAdultsSortedDesc.reduce((acc, u) => acc + u.age, 0) /
      frenchAdultsSortedDesc.length;

// Affichage
console.log("adultes français:", frenchAdults);
console.log("noms+âges triés desc:", frenchAdultsSortedDesc);
console.log("moyenne d’âge:", avgAgeFrenchAdults);

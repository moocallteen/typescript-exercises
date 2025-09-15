// npx tsc exercises/01-basics/01-variables.ts to compilate
// node exercises/01-basics/01-variables.js to run

console.log("----------Variables Exercise----------");

let greetingsVariable: string = "Hello, Golowa!";
console.log(greetingsVariable);

console.log("----------Types Of Variables----------");
let stringVariable: string = "String Variable";
let numberVariable: number = 10;
let booleanVariable: boolean = true;

console.log(stringVariable, numberVariable, booleanVariable);

const numberValToString = numberVariable.toString();

console.log("Original Number Variable:", numberVariable);
console.log("Number as a string:", numberValToString);

const stringToLowerCase = stringVariable.toLocaleLowerCase();

console.log("Original String vs Lowercase:", stringVariable, stringToLowerCase);
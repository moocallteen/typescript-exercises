// npx tsc exercises/01-basics/01-variables.ts to compilate
// node exercises/01-basics/01-variables.js to run
console.log("----------Variables Exercise----------");
var greetingsVariable = "Hello, Golowa!";
console.log(greetingsVariable);
console.log("----------Types Of Variables----------");
var stringVariable = "String Variable";
var numberVariable = 10;
var booleanVariable = true;
console.log(stringVariable, numberVariable, booleanVariable);
var numberValToString = numberVariable.toString();
console.log("Original Number Variable:", numberVariable);
console.log("Number as a string:", numberValToString);
var stringToLowerCase = stringVariable.toLocaleLowerCase();
console.log("Original String vs Lowercase:", stringVariable, stringToLowerCase);

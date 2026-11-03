//difference between calling a function and declaring a function.
//function declarationExample() {
//    console.log("Hello World!");
//}
//declarationExample(); // This is a function call.


//declaration and assigning the variable name
//const declarationExample2 = function() {
  //  console.log("This is a function expression.");
//}
//declarationExample2(); // This is a function call.
//parameterized function

//camelCasing is a naming convention in which the first letter of the first word is lowercase, and the first letter of each subsequent word is capitalized. This is commonly used in JavaScript for naming functions and variables.


//loops
//types of loops: for, while, do while



//for loop

//for (let i = 0; i < 5; i++) {
   // console.log(i);
//}



//while loop
//let i = 0;
//while (i < 5) {
  //  console.log(i);
    //i++;
//}

//foreach loop

//const fruits = ["apple", "banana", "orange"];
//fruits.forEach(function(fruit) {
//    console.log(fruit);
//});

// how to find the largest number in an array

const numbers = [9,4,7,2,5];
let largest = numbers[0];
for (let a = 1; a < numbers.length; a++){
    if (numbers[a] > largest ){
        largest = numbers[a];
    }
}

console.log(largest); // Output: 9
console.log(largest); // Output: -1
//how to sum arrays
const sumArray = [2,2,2,2,2,2]
let sum = 0;
for (let a = 0; a < sumArray.length; a++){
    sum += sumArray[a];
}
console.log(sum); // Output: 12
// Q1
// alert("Welcome! Muhammad Faizan");

//Q 2
// let firstName = "Muhammad";
// let lastName = "Faizan";
// console.log("Welcome " + firstName + " " + lastName);

//Q 3
// let age  = 20;
// console.log("I am " + age + " years old");

//Q 4
// let name = "Ali";
// let _name = "Sara";
// let $name = "John";
// let myName123 = "Adeel";

//Q5
// let a = 10;
// let b = 5;
//   document.write("Add: " + (a + b) + "<br>");
//   document.write("Subtract: " + (a - b) + "<br>");
//   document.write("Multiply: " + (a * b) + "<br>");
//   document.write("Divide: " + (a / b));

//Q6
// let a = 10;
// let b = 3;
//   document.write("Modulus: " + (a % b) + "<br>");
//   document.write("Pre-increment: " + (++a) + "<br>");   
//   document.write("Post-increment: " + (a++) + "<br>");

//Q7
// let num1 = (3 + 4) * 2;
// console.log(num1);

//Q8
// let num2 = 10 - (2 + 3) * 2;
// let num3 = ((2 + 3) * 4) / 2;
// console.log(num1, num2, num3);

//Q9
// let age = prompt("Enter your age:");
//   age = Number(age);
// if (age < 13) {
//     console.log("You're a child.");
// }
// else if (age < 20) {
//     console.log("You're a teenager.");
// } 
// else {
//     console.log("You're an adult.");
// }

//Q 10
// let temp = prompt("Enter temperature:");
//   temp = Number(temp);
// if (temp < 0) {
//   console.log("Freezing");
// }
// else if (temp < 10) {
//  console.log("Too cold");
// } 
// else if (temp <= 25) {
//  console.log("Just right");
// }
// else {
//   console.log("Too hot");
// }

//Q 11
// let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
// for (let i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
// }

//Q12
// let fruits = ["Apple", "Banana", "Mango"];

// fruits.push("orange");
// fruits.push("Grapes");
// fruits.pop();
// for (let i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
// }

//Q13
// let fruits = ["Apple", "Banana", "Mango", "Orange"];
// console.log(fruits);
// fruits.splice(2, 0, "Kiwi"); 
// fruits.splice(2, 1);
// let firstThree = fruits.slice(0, 3);
// console.log("Final Fruits: " + fruits.join(", "));
// console.log("Sliced Fruits: " + firstThree.join(", "));

//Q14
// let numbers = [10, 20, 35, 51, 60];
//   let found = false;

// for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] > 50) {
//     found = true;
//     break;
//     }
// }
// if (found) {
//     console.log("A number greater than 50 was found.");
// }
// else {
//     console.log("No number greater than 50 found.");
// }

//Q15
// for (let i = 1; i <= 1; i++) {
//     for (let j = 1; j <= 10; j++) {
//       console.log(i + " x " + j + " = " + i * j);
//     }
// }

//Q16
// let fullName = prompt("Enter your full name:");
// console.log("Original:", fullName);
// console.log("Length:", fullName.length);
// console.log("Uppercase:", fullName.toUpperCase());
// console.log("Lowercase:", fullName.toLowerCase());

//Q17
// let name = prompt("Enter your full name:");
//   let space = name.indexOf(" ");
//   let firstName = name.slice(0, space);
//   let lastName = name.slice(space + 1);
//   console.log("First Name:", firstName);
//   console.log("Last Name:", lastName);

//Q18
// let sentence = "This is a bad idea. Very bad indeed!";
// let updated = sentence.replace(/bad/g, "good");
//  console.log("Real:", sentence);
//  console.log("Updated:", updated);

// // Q19
//   let rolls = [];
// for (let i = 0; i < 10; i++) {
//  let dice = Math.floor(Math.random() * 6) + 1;
//  rolls.push(dice);
// }
// console.log("Rolled Numbers Array:", rolls);
// let frequency = [0, 0, 0, 0, 0, 0];
// for (let i = 0; i < rolls.length; i++) {
//     let rolledNumber = rolls[i];
//     frequency[rolledNumber - 1]++;
// }
// for (let i = 0; i < 6; i++) {
//     console.log((i + 1), "appeared", frequency[i], "times");
// }

//Q20
// let input = prompt("Enter a number:");
// let intNum = parseInt(input);
// let floatNum = parseFloat(input);

// console.log("Original (string):", input);
// console.log("As Integer:", intNum);
// console.log("As Float:", floatNum);
// console.log("Multiplied by 2:", floatNum * 2);

false
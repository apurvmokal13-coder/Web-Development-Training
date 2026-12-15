// Problem 1: Create a function to add two numbers and return the result

// function add(num1, num2) {
//     let a = num1
//     let b = num2
//     let ans = a + b
//     return ans
// }
// let result = add(5, 4)
// console.log(result)

// console.log(a)


// Problem 2: Check if the name matches and print the full name using block-scoped variables

// let name = "Apurv"
// if (name == "Apurv") {
//     let l_name = "Mokal"
//     console.log(name, l_name)
// }


// Problem 3: Check if a person is eligible to drive based on their age

// let age = 17;
// if (age > 18) {
//     console.log("U r eligible to drive!");
// }
// else {
//     console.log("U r not eligible to drive");
// }


// Problem 4: Assign a grade based on the student's marks

// let marks = 78;

// if (marks >= 90) {
//     console.log("U have scored A+ grade");
// } else if (marks >= 80) {
//     console.log("U have scored A grade");
// } else if (marks >= 70) {
//     console.log("U have scored B grade");
// } else if (marks >= 60) {
//     console.log("U have scored C grade");
// } else if (marks >= 40) {
//     console.log("U have scored D grade");
// } else {
//     console.log("U have failed");
// }


// Problem 5: Validate username and password using nested if-else statements

// let username = "admin";
// let password = "12345678";

// if (username === "admin") {
//     if (password === "12345678") {
//         console.log("Login successful!");
//     } else {
//         console.log("Incorrect password!");
//     }
// } else {
//     console.log("Invalid username!");
// }


// Problem 6: Print the day of the week corresponding to a given day number using a switch statement

// let day = 4;

// switch (day) {
//     case 1:
//         console.log("MONDAY");
//         break;
//     case 2:
//         console.log("TUESDAY");
//         break;
//     case 3:
//         console.log("WEDNESDAY");
//         break;
//     case 4:
//         console.log("THURSDAY");
//         break;
//     case 5:
//         console.log("FRIDAY");
//         break;
//     case 6:
//         console.log("SATURDAY");
//         break;
//     case 7:
//         console.log("SUNDAY");
//         break;
//     default:
//         console.log("Invalid day! Please enter a number between 1 and 7.");
// }


// Problem 7: Verify both username and password using the logical AND (&&) operator before granting login access

// let user = "xyz"
// let password = "1234"
// if (user === "xyz" && password === "1234") {
//     console.log("Login Successful")
// }


// Problem 8: Check if a person is eligible for a discount based on senior age or student status using the logical OR (||) operator

// let age = 65;
// let is_student = false;

// if (age >= 60 || is_student === true) {
//     console.log("u r eligible for discount!");
// } else {
//     console.log("U r not eligible for discount");
// }


// Problem 9: Check if a product is unavailable or available using the logical NOT (!) operator

// let is_available = false;

// if (!is_available) {
//     console.log("Product is unavailable");
// }


// Problem 10: Print numbers from 1 to 10 using a for loop

// for (i = 1; i <= 10; i++) {
//         console.log(i)
//     }


// Problem 11: Print all prime numbers from 0 to 20 using nested for loops

// for (let i = 2; i <= 20; i++) {
//         let isPrime = true;
//         for (let j = 2; j < i; j++) {
//             if (i % j === 0) {
//                 isPrime = false;
//                 break;
//             }
//         }
//         if (isPrime) console.log(i);
//     }


// Problem 12: Print numbers in reverse from 10 down to 1 using a for loop

// for (i = 10; i > 0; i--) {
//         console.log(i);
//     }


// Problem 13: Calculate and print the running sum of numbers from 0 to 10 using a for loop

// let sum=0
// for(i=0;i<=10;i++){
//     sum = sum + i;
//     console.log(sum);
// }


// Problem 14: Print numbers from 3 to 10 using a while loop

// let num = 3;
// while(num<=10){
//     console.log(num);
//     num++;
// }


// Problem 15: Print numbers from 1 to 10 while skipping 5 and 8 using the continue statement

// for (let i = 1; i <= 10; i++) {
//     if (i === 5 || i === 8) {
//         continue;
//     }
//     console.log(i);
// }


// Problem 16: Handle a ReferenceError gracefully using a try...catch block when accessing an undeclared variable

// let x = 17;

// try {
//     console.log(y);
// } catch (error) {
//     console.log("Error Occured!", error.message);
// }


// Problem 17: Throw and catch a custom error when attempting to divide a number by zero using try...catch

// let a = 10;
// let b = 0;

// if (b === 0) {
//     console.log("Error Occured! Cannot divide by zero");
// } else {
//     console.log(a / b);
// }


// Problem 18: Validate a filename and throw a custom error if the file is not found using try...catch

let filename = "abc.txt";

try {
    if (filename !== "data.txt") throw "File not found";
    console.log("File opened");
} catch (error) {
    console.log("Error Occured!", error);
}

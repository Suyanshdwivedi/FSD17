// //console.log('Hello javascript')

// const x = 10;
// const y = 30;
// Sum = x+y;
// console.log(Sum)

// let a = 5;
// let b = 10;
// // [a,b] = [b,a]
// // console.log(a,b)
// a = a+b;
// b = a-b;//5
// a = a-b;//10
// console.log(a,b)

// const a = 10;
// square = a*a;
// console.log(square)


// const c = 38;
// const f = 9/5 * c + 32
// console.log(f,"C")

//SI = (p*r*t)/100;
// let emi;
// const loan = 1000000;
// const year = 5;
// const rate = 10;
// const SI = (loan+year+rate)/100;
// const amount = loan+SI;
// const months = year * 12;
// emi = amount / months
// console.log(emi)


// const x = 10;
// if(x>0 ){
//     console.log('positive')
// } else {
//     console.log('negative')
//}


// let num = 10;
// if(num % 2 == 0){
//     console.log('Even')
// }

// const x = 10;
// const y = 15;
// z = x + y;
// console.log(z)



// // Write a program to swap two numbers using a third variable.
// let a = 10;
// let b = 20;
// let c = a;
// a = b;
// b = c;
// console.log(a,b)

// // Write a program to swap two numbers without using a third variable.
// let a = 40;
// let b = 80;
// [a,b] = [b,a]
// console.log('Swap of two number:', a,b)


// // Write a program to find the square of a number
// const num = 5;
// Square = num * num;
// console.log(Square)


// // Write a program to find the cube of a number.
// const num = 9;
// Cube = num * num * num;
// console.log(Cube)


// // Write a program to calculate the area of a rectangle.
// const length = 50;
// const width = 90;
// area = length *  width;
// console.log(area)


// // Write a program to calculate the area of a circle.
// const r = 18;
// // const pi = 22/7;   // math.PI
// AreaOfCircle = Math.PI * r * r;
// console.log(AreaOfCircle)


// // Write a program to convert Celsius temperature to Fahrenheit.
// // Formula F = (9/5)C + 32
// const c = 38;
// Fahrenheit = (9/5) * c + 32;
// console.log("Temperature in fahrenheit:",Fahrenheit)


// // Write a program to convert Fahrenheit to Celsius.
// // Formula C = (5/9)(F - 32)
// const f = 100.4;
// Celsius = (5/9) * (f - 32);
// console.log('Temperature in celsius:',Celsius)


// // Write a program to calculate simple interest.
// const p = 12000;
// const r = 18;
// const t = 2 + (6/12);
// SI = (p * r * t)/100;
// console.log(SI)


// // Write a program to calculate the average of three numbers.
// const a = 54;
// const b = 68;
// const c = 98;
// const sum = a + b + c;
// const quantity = 3;
// const average = sum / quantity;
// console.log('Average is:',average)


// // Write a program to find the remainder when one number is divided by another.
// const a = 124;
// const b = 21;
// const Remainder = a % b;
// console.log(Remainder)


// // Write a program to print the datatype of a variable.
// let a = 1;
// let b = true;
// let c = 'hello';
// let d = [1,3,4,5,6];
// let e = null;
// let f;
// let g = {name:"suyansh"}
// console.log(typeof(a));
// console.log(typeof(b));
// console.log(typeof(c));
// console.log(typeof(d));
// console.log(typeof(e));
// console.log(typeof(f));
// console.log(typeof(g));



// // 💡 Best Practice:
// // 👉 Use template literals (${}) — clean aur modern tarika hai.
// // Write a program to concatenate two strings.
// const str1 = 'hello';
// const str2 = 'Guys';
// console.log(`${str1} ${str2}`)



// // Write a program to calculate the perimeter of a rectangle.
// const l = 23;
// const w = 56;
// let perimeter = 2 * (l + w);
// console.log(perimeter)



// // Write a program to calculate the area of a triangle
// const base = 32;
// const height = 45;
// const area = (1/2) * base * height;
// console.log('Area of a triangle :', area)



// // Write a program to find the total marks of 5 subjects.
// const sub1 = 78;
// const sub2 = 87;
// const sub3 = 76;
// const sub4 = 87;
// const sub5 = 90;
// const TotalMarks = sub1 + sub2 + sub3 + sub4 + sub5;
// console.log(TotalMarks)



// // Write a program to calculate percentage from marks.
// const sub1 = 78;
// const sub2 = 87;
// const sub3 = 76;
// const sub4 = 87;
// const sub5 = 90;
// const TotalMarks =  sub1 + sub2 + sub3 + sub4 + sub5;
// const maximumMarks = 500;
// const percentage = (TotalMarks / maximumMarks) * 100;
// console.log(percentage)



// // Write a program to convert minutes into seconds.
// const m = 5;
// const second = m * 60;
// console.log(second)


// // Write a program to convert hours into minutes.
// const hour = 5;
// const minute = hour * 60;
// console.log(minute)



// // Write a program to calculate the age of a person from birth year
// const BornYear = 2005;
// const CurrentYear = new Date().getFullYear();
// console.log('The age of a person:',CurrentYear - BornYear)

// const birthDate = new Date(2004, 5, 15); // (year, month-1, day)
// const today = new Date();
// const diff = today - birthDate;
// const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
// const years = Math.floor(totalDays / 365);
// const months = Math.floor((totalDays % 365) / 30);
// const days = (totalDays % 365) % 30;

// console.log("Age is:", years, "years", months, "months", days, "days");



// // Write a program to find the sum of digits of a two-digit number.
// const num = 89;
// const tens = Math.floor(89 / 10);
// const ones = 89 % 10;
// const Sum = tens + ones;
// console.log(Sum)




// function sumOfDigits(num) {
//     return Math.floor(num / 10) + (num % 10);
// }

// console.log(sumOfDigits(56));


// function sumofDigits(num){
//     const tens = Math.floor(num/10);
//     const ones = num % 10;
//     return sum = tens + ones;
// }
// console.log(sumofDigits(90))



// // Write a program to find the product of two numbers.
// function product(a,b){
//     return a * b;
// }
// const result = product(25,4);
// console.log("Product is:", result )



// function product(){
//     const a = 4;
//     const b = 9;
//     return a * b;
// }

// const result = product();
// console.log('product is:', result)






// // Write a program to print a number entered by the user.
// function userInput(num){
//     return num;
// }
// const result = userInput(56);
// console.log(result)

// const num = Number(prompt("Enter the Number"))
// console.log(num)





// // Write a program to find the difference between two numbers.
// function Difference(a,b){
//     return a - b;
// }
// const result = Difference(100,78);
// console.log("difference is:", result)





// // Write a program to calculate the square root of a number.
// // Newton raphson method
// function squareRoot(num){
//     return Math.sqrt(num);
// }
// const result = squareRoot()
// console.log(result)


// function squareRoot(num){
//     if(num === 0){
//         return 0;
//     }
//     let guess = num/2;
//     for(let i = 0; i < 10; i++){
//         guess = (guess + num/guess)/2
//     }
//     return guess;
// }
// const result = squareRoot(5);
// console.log(result)



// function squareRoot(num){
//     if(num === 0){
//         return 0;
//     }
//     let x = num/2;
//     for(let i = 0; i < 10; i++){
//         x = (x + num/x)/2
//     }
//     return x;
// }
// const result = squareRoot(25)
// console.log(result)



// // Write a program to find the power of a number.

// function findPower(base, power) {
//     let result = 1;

//     for (let i = 0; i < power; i++) {
//         result = result * base;
//     }

//     return result;
// }
// console.log(findPower(2, 3)); // 8



// function calculate(base, power) {
//     let result = 1;
//     for (let i = 1; i <= power; i++) {
//         result = result * base
//     }
//     return result
// }
// console.log(calculate(2, 3))





// function calculate(base,power) {
//     let result = 1;
//     for(let i = 1; i <= power; i++){
//         result = result * base;
//     }
//     return result;
// }
// let find = calculate(2,3)
// console.log(find)




// // Write a program to convert kilometers into meters.
// function convert(kilometers){
//     const meters = kilometers * 1000;
//     return meters;

// }
// const result = convert(1)
// console.log(`${result} Meters`)




// // Write a program to convert meters into centimeters.
// function convert(meters) {
//     let Centemeter = meters * 100;
//     return Centemeter;
// }
// console.log(`${convert(1000)} Cm.`)


// // Write a program to check if a number is positive.
// function number(num){
//     if(num > 0){
//         console.log('Positive number')
//     } else if(num === 0){
//         console.log('number is Zero')
//     }
//     else{
//         console.log('Negative number')
//     }
// }
// const result = number(0)



// // Write a program to check if a number is even.
// function program(num){
//     if(num % 2 === 0){
//         return 'Even Number';
//     } else {
//         return 'Odd Number';
//     }
// }
// console.log(program(0));
// console.log(program(4));
// console.log(program(-24));




// //Write a program to check if a number is divisible by 5.
// function divide(num){
//     if(num % 5 === 0){
//         return 'divisible by 5'
//     } else {
//         return 'Not divisible by 5'
//     }
// }
// console.log(divide(45))

// // Ternary Operator
// function divisibleBy5(num){
//     return num % 5 === 0 ? 'Divisible by 5' : 'Not Divisible'
// }
// console.log(divisibleBy5(870))






// // Write a program to check if a number is divisible by 10.
// function divisibleby10(num){
//     if(num % 10 === 0){
//         return 'Divisible by 10'
//     } else{
//         return 'Not Divisible'
//     }
// }
// const result = divisibleby10(450);
// console.log(result)

// // ternary operator
// function divisibleby10(num) {
//     return num % 10 === 0 ? 'Divisible By 10' : 'Not Divisible'
// }
// console.log(divisibleby10(7907))



// // Write a program to check if a person is eligible to vote.
// function eligible(age){
//     if(age <= 0){
//         return 'Please enter the valid data.'
//     } else if(age >= 18){
//         return 'Eligible for Voting...'
//     } else{
//         return 'Not Eligible for Voting...'
//     }
// }
// console.log(eligible(32));
// console.log(eligible(-2));
// console.log(eligible(0));
// console.log(eligible(18));






// Write a program to check if a number is greater than 100.
// function checkNumber(num){
//     if(num === 100){
//         return 'it is equal to 100'
//     }else if(num > 100){
//         return 'Number is greater than 100.'
//     } else{
//         return 'Number is less than 100.'
//     }
// }
// console.log(checkNumber(100));
// console.log(checkNumber(101));
// console.log(checkNumber(0));
// console.log(checkNumber(-100));




// // Write a program to check if a number is less than 50.
// function checkNumber(num){
//     return num < 50 ? 'less than 50' : 'greater than 50'
// }
// console.log(checkNumber(34))




// // Write a program to check if a number is zero.
// function checkNumber(num){
//     return num === 0 ? 'Number is Zero' : 'Not a Zero'
// }
// console.log(checkNumber(0));





// // Write a program to check if a character is vowel.
// function checkCharacter(character){
//     if('aeiouAEIOU'.includes(character)){
//         return 'character i VOWEL'
//     } else {
//         return 'character is Consonent'
//     }
// }
// console.log(checkCharacter('b'))




// function checkVowel(char) {
//     if (
//         char === 'a' || char === 'e' || char === 'i' ||
//         char === 'o' || char === 'u' ||
//         char === 'A' || char === 'E' || char === 'I' ||
//         char === 'O' || char === 'U'
//     ) {
//         return "Vowel";
//     } else {
//         return "Not a vowel";
//     }
// }

// console.log(checkVowel('a'));
// console.log(checkVowel('B'));

// function vowel(char) {
//     char = char.toLowerCase();
//     if('aeiou' .includes(char)){
//         console.log('vowel')
//     } else {
//        console.log('consonent')
//     }
// }
// vowel("A")







// // Write a program to check if a character is uppercase.
// function isUppercase(char){
//     if(char >= 'A' && char <= 'Z'){
//         return "Uppercase"
//     } else {
//          return "Lower Case"
//     }
// }
// console.log(isUppercase("d"))
// console.log(isUppercase("H"))



// // Write a program to check if a number is multiple of 7.

// function isMultipleof7(num) {
//     if (num % 7 === 0) {
//         return 'Multiple of 7.......'
//     } else {
//         return 'Not Multiple of 7.......'
//     }
// }

// console.log(isMultipleof7(50))


// // Write a program to check if a number is divisible by 3.
// function isDivisibleBy3(num){
//     if(num % 3 === 0){
//         return "Divisible By 3....";
//     } else {
//         return "Not Divisible By 3...."
//     }
// }
// console.log(isDivisibleBy3(34))




// // Write a program to check if a number is greater than 500.
// function isGreaterThan(num){
//     if(num >= 500){
//         return 'greater than 500....'
//     } else {
//         return 'greater than 500....'
//     }
// }
// console.log(isGreaterThan(798));





// // Write a program to check if a student passed (marks ≥ 40)
// function checkPassed(marks){
//     if(marks >= 40){
//         return 'student passed';
//     } else {
//         return 'Not passed'
//     }
// }
// console.log(checkPassed(65));



// // Write a program to check if temperature is above 30°C.
// function temperatureIsAbove30(temp){
//     if(temp > 30){
//         return 'temperature is above 30°C.....'
//     } else {
//         return 'temperature is below 30°C.....'
//     }
// }
// console.log(temperatureIsAbove30(55));



// // Write a program to check if a string length is greater than 5.
// function stringLength(str){
//     if(str.length > 5){
//         return 'A String Length is greater than 5.'
//     } else{
//         return 'A String Length is not greater than 5.'
//     }
// }
// console.log(stringLength('Hello'));
// console.log(stringLength('Suyansh'));




// // Write a program to check if a number is a two-digit number.
// function twoDigitNumber(num) {
//     if (num >= 10 && num <= 99) {
//         return 'a two-digit number.'
//     } else {
//         return 'Not a two-digit number.'
//     }
// }
// console.log(twoDigitNumber(53))






// //SECTION 3 — IF-ELSE (51–75)

// Write a program to check whether a number is divisible by both 3 and 5.
function divisible(num){
    if(num % 3,5 == 0){
        return "number is divisible by both 3 and 5"
    } else{
        return  "number is not divisible by both 3 and 5"
    }
}
console.log(divisible(16))
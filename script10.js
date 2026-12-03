"use strict";

// Завдання 1
console.log("JavaScript успішно підключено!");


// Завдання 2
const name = "Ілля";
let age = 16;
const averageGrade = 7.5;
const isStudent = true;

let emptyVariable;
const nullVariable = null;
const bigNumber = 12345678901234567890n;
const uniqueId = Symbol("id");

console.log(name, typeof name);
console.log(age, typeof age);
console.log(averageGrade, typeof averageGrade);
console.log(isStudent, typeof isStudent);
console.log(emptyVariable, typeof emptyVariable);
console.log(nullVariable, typeof nullVariable);
console.log(bigNumber, typeof bigNumber);
console.log(uniqueId, typeof uniqueId);


// Завдання 3
function showConversion(value, result) {
    console.log(
        value, typeof value,
        "=>", result, typeof result
    );
}

showConversion("125", Number("125"));
showConversion("15.75", Number("15.75"));
showConversion(250, String(250));
showConversion(true, String(true));
showConversion("false", Boolean("false"));
showConversion(0, Boolean(0));
showConversion(1, Boolean(1));
showConversion(null, Number(null));
showConversion("45px", parseInt("45px"));
showConversion("12.5kg", parseFloat("12.5kg"));


// Завдання 4
const firstString = "25";
const secondString = "5";

const firstNumber = Number(firstString);
const secondNumber = Number(secondString);

console.log("Сума:", firstNumber + secondNumber);
console.log("Різниця:", firstNumber - secondNumber);
console.log("Добуток:", firstNumber * secondNumber);

console.log("Додавання рядків:", firstString + secondString);


// Завдання 5
console.log('Number("hello"):', Number("hello"));
console.log('Number(""):', Number(""));
console.log('Boolean("0"):', Boolean("0"));
console.log('Boolean(""):', Boolean(""));
console.log('String(null):', String(null));
console.log('"10" + 5:', "10" + 5);
console.log('"10" - 5:', "10" - 5);
console.log("typeof null:", typeof null);
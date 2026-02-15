let num1 = 10;
let num2 = 5;

console.log(num1);
console.log(num2);
document.write("<h3>Завдання 3:</h3>");
document.write("<p>Початкові значення: var1 = " + num1 + ", var2 = " + num2 + "</p>");
num1 = num2;

console.log(num1);
document.write(num1);

///// sav 4
let myObject ={
    String: "Якийсь текст",
    Number: 42,
    Boolean: true,
    Undefined: undefined,
    Null: null
}
console.log("Завдання 4 (Об'єкт):", myObject);

// sav 5
let isAdult = confirm("Ви досягли повнолітнього віку?");
console.log("Завдання 5 (isAdult):", isAdult);

//// sav 6

let firstName = "Max";
let lastName = "Pasternak";
let studyGroup = "KN-321";
let birthYear = 2009; 
let isMarried = false; 

console.log("Завдання 6 (Number, Boolean, String):");
console.log(birthYear);
console.log(isMarried);
console.log(firstName, lastName, studyGroup);

let varNull = null;
let varUndefined;

console.log("Тип змінної varNull:", typeof varNull); 
console.log("Тип змінної varUndefined:", typeof varUndefined);

//sav 7

let login = prompt("Введіть ваш логін:", "User");
let email = prompt("Введіть ваш email:", "usermale@gmail.com");
let password = prompt("Введіть ваш пароль:", "qwerty");


document.write("<h3>Завдання 7:</h3>");
document.write("Dear " + login + ", your email is " + email + ", your password is " + password );

// sav 8

let secondsInMinute = 60;
let minutesInHour = 60;
let hoursInDay = 24;
let daysInMonth = 30; 

let secondsInHour = secondsInMinute * minutesInHour;
let secondsInDay = secondsInHour * hoursInDay;
let secondsInMonth = secondsInDay * daysInMonth;


document.write("<h3>Завдання 8:</h3>");
document.write("<p>Секунд в годині: " + secondsInHour + "</p>");
document.write("<p>Секунд в добі: " + secondsInDay + "</p>");
document.write("<p>Секунд в місяці (30 днів): " + secondsInMonth + "</p>");
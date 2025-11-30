const promptMessage = "Введіть градуси за Цельсієм";
const degrees = prompt(promptMessage);
let celsium = Number(degrees);
let fahrenheit = (celsium * 9) / 5 + 32;
console.log(fahrenheit);

const promptMessage2 = "Введіть кількість днів";
const days = prompt(promptMessage2);
let daysInMonth = Number(days);
let hoursInMonth = daysInMonth * 24;
let minutesInMonth = hoursInMonth * 60;
console.log(hoursInMonth, minutesInMonth);

let health = Number(prompt("Введіть ваш рівень здоров'я"));
let energy = Number(prompt("Введіть ваш рівень енергії"));
health -= 20;
energy -= 15;
console.log(health, energy);
console.log("Здоров'я після шкоди:", health);
console.log("Енергія після втрати:", energy);

let totalPrice = Number(prompt("Введіть суму покупки"));
let discount = 0.1;
let discountedPrice = totalPrice * (1 - discount);
console.log("Ціна після знижки:", discountedPrice);

const floatNumber = Number(
  prompt("Введіть число з плаваючою комою для округлення вниз")
);
let roundedDown = Math.floor(floatNumber);
console.log("Округлене вниз:", roundedDown);

const floatString = prompt("Введіть десяткове число (рядком)");
let parsedFloat = parseFloat(floatString);
console.log("Перетворене десяткове число:", parsedFloat);

const intString = prompt("Введіть ціле число (рядком)");
let parsedInt = parseInt(intString);
console.log("Перетворене ціле число:", parsedInt);

let number = Number(prompt("Введіть число для знаходження квадратного кореня"));
let sqrtNumber = Math.sqrt(number);
console.log("Квадратний корінь:", sqrtNumber);

const integer = Number(prompt("Введіть ціле число (для перетворення у рядок)"));
const stringNumber = prompt("Введіть число-рядок (для перетворення у ціле)");

let convertedInt = parseInt(stringNumber);
console.log("Рядок у число:", convertedInt);

let convertedString = integer.toString();
console.log("Число у рядок:", convertedString);

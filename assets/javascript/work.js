// 1

let cycleNumCount = 1;
let TOTAL_QUANTITY_CYCLE = 10;

while (cycleNumCount <= TOTAL_QUANTITY_CYCLE) {
  if (cycleNumCount % 2 === 0) {
    console.log(cycleNumCount);
  }
  cycleNumCount++;
}

// 2

const SAVED_USER_PASSWORD = "qwe";

let inputPasswordUser = prompt("Введите пароль:");

while (inputPasswordUser !== SAVED_USER_PASSWORD) {
  inputPasswordUser = prompt("Введите пароль:");
}

console.log("Вы успешно ввошли в систему!");

// 3

let LIMIT_NUMBER = 100;
let number = 1;
let sum = 0;

while (number <= LIMIT_NUMBER) {
  sum = sum + number;
  number++;
}

console.log(sum);

// 4

let LIMIT_NUMBER_FOR_OUTPUT = 50;

for (
  let number_for_output = 10;
  number_for_output <= LIMIT_NUMBER_FOR_OUTPUT;
  number_for_output += 5
) {
  console.log(number_for_output);
}

// 5

let symbol = "*";
let sizeTriangle = Number(prompt("Введите в цифрах размер треугольника:"));

if (sizeTriangle > 0) {
  let line = "";
  let number_of_lines = 1;

  while (number_of_lines <= sizeTriangle) {
    line = line + symbol;
    console.log(line);
    number_of_lines++;
  }
} else {
  alert("Введите корректное число больше 0");
}

// 6

let symbol_2 = "*";
let empty_symbol = " ";
let size = 5;

for (let i = 1; i <= size; i++) {
  let line = "";

  for (let j = 1; j <= size; j++) {
    if (i === 1 || i === size || j === 1 || j === size || i === j) {
      line += "*";
    } else {
      line += " ";
    }
  }

  console.log(line);
}

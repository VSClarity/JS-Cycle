// 1/

TOTAL_QUANTITY_CYCLE = 10;

for (
  let cycleNumCount = 1;
  cycleNumCount <= TOTAL_QUANTITY_CYCLE;
  cycleNumCount++
) {
  if (cycleNumCount % 2 === 0) {
    console.log(cycleNumCount);
  }
}

// 3

let LIMIT_NUMBER = 100;
let sum = 0;

for (let number = 1; number <= LIMIT_NUMBER; number++) {
  console.log(sum);
  sum = sum + number;
}

console.log(sum);

// 5

let symbol = "*";
let sizeTriangle = Number(prompt("Введите в цифрах размер треугольника:"));

if (sizeTriangle > 0) {
  let line = "";

  for (
    let number_of_lines = 1;
    number_of_lines <= sizeTriangle;
    number_of_lines++
  ) {
    line = line + symbol;
    console.log(line);
  }
} else {
  alert("Введите корректное число больше 0");
}
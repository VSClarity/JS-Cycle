// 5

let symbol = "*";
let sizeTriangle = Number(prompt("Введите в цифрах размер треугольника:"));
let line = "";
let number_of_lines = 1;

while (number_of_lines <= sizeTriangle) {
  line = line + symbol;
  number_of_lines++;
  console.log(line);
}

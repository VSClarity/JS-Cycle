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

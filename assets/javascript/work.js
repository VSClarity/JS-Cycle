
// 2

const SAVED_USER_PASSWORD = "qwe";

let inputPasswordUser = prompt("Введите пароль:");

while (inputPasswordUser !== SAVED_USER_PASSWORD) {
  inputPasswordUser = prompt("Введите пароль:");
}

console.log("Вы успешно ввошли в систему!");

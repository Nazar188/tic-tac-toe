board = ["X", "X", "X", "", "", "", "", "", ""];
console.log("Тест 1 - перемога X по рядку:", checkWin("X")); // true

board = ["O", "", "", "", "O", "", "", "", "O"];
console.log("Тест 2 - перемога O по діагоналі:", checkWin("O")); // true

board = ["X", "O", "X", "O", "X", "O", "O", "X", "O"];
console.log("Тест 3 - немає перемоги X:", checkWin("X")); // false

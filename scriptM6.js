(() => {
  // Task 1: Simple Calculator using Switch Statement
  var num1 = 10;
  var num2 = 4;
  var operators = ["x", "+", "-", ":"];
  var random = Math.floor(Math.random() * operators.length);
  var choosenOperator = operators[random];
  var total;

  switch (choosenOperator) {
    case "x":
      total = num1 * num2;
      console.log(total);
      break;
    case "+":
      total = num1 + num2;
      console.log(total);
      break;
    case "-":
      total = num1 - num2;
      console.log(total);
      break;
    case ":":
      total = num1 / num2;
      console.log(total);
      break;
  }

  num1 = Math.floor(Math.random() * 10) + 1;
  num2 = Math.floor(Math.random() * 10) + 1;

  // Task 2: Set Game Level using Ternary Operator
  var score = 120;
  var level = score > 100 ? 2 : 1;
  console.log("Game Level:", level);
})();

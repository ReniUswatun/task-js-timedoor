(() => {
  // Calculator Program
  function add(a, b) {
    return a + b;
  }
  function subtract(a, b) {
    return a - b;
  }
  function multiply(a, b) {
    return a * b;
  }
  function divide(a, b) {
    if (b === 0) {
      return "Error: Division by zero";
    }
    return a / b;
  }

  const num1 = 10;
  const num2 = 5;
  console.log("Addition: " + add(num1, num2));
  console.log("Subtraction: " + subtract(num1, num2));
  console.log("Multiplication: " + multiply(num1, num2));
  console.log("Division: " + divide(num1, num2));

  // Trivia
  var questions = [
    "What is the capital city of Indonesia?",
    "Which country is famous for the Eiffel Tower?",
    "Where do kangaroos originate from?",
    "What is the smallest country in the world?",
    "Which country is known as the Land of the Rising Sun?",
  ];

  var answerKeys = ["Jakarta", "France", "Australia", "Vatican", "Japan"];
  var score = 0;
  var counter = 0;
  while (counter < questions.length) {
    var userAnswer = prompt(
      "Question " + (counter + 1) + ":\n" + questions[counter],
    );
    if (userAnswer !== null) {
      if (userAnswer.toLowerCase() === answerKeys[counter].toLowerCase()) {
        score += 20;
      }
    }
    counter++;
  }
  console.log("Trivia Quiz Finished!");
  console.log("Your total score is: " + score);
})();

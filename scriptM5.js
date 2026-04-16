(() => {
  // Practice 1 Task 1
  function checkNumber(num) {
    if (num > 0) {
      return "positive";
    } else if (num < 0) {
      return "negative";
    } else {
      return "not negative or positive";
    }
  }
  console.log(checkNumber(-40));
  console.log(checkNumber(50));
  console.log(checkNumber(0));

  // Practice 1 Task 2
  function checkAge(age) {
    if (age >= 17) {
      return "eligible for a driver's license";
    } else {
      return "not eligible for a driver's license";
    }
  }

  console.log(checkAge(8));
  console.log(checkAge(17));
  console.log(checkAge(20));

  // Pactice 1 Task 3
  function determineGrade(score) {
    if (score > 90) {
      return "grade A";
    } else if (score > 75) {
      return "grade B";
    } else if (score > 60) {
      return "grade C";
    } else {
      return "grade D";
    }
  }

  console.log(determineGrade(95));
  console.log(determineGrade(80));
  console.log(determineGrade(65));
  console.log(determineGrade(50));

  // Practice 1 Task 4
  let totalPayment = 200000;
  let member = true;

  if (member) {
    totalPayment *= 0.9; // 10% discount
  }

  console.log("Total payment: " + totalPayment);

  // Practice 1 Task 5
  let chosenPlayer = "Knight";

  if (chosenPlayer === "Knight") {
    console.log("Welcome, Knight the hero!");
  } else if (chosenPlayer === "Wizard") {
    console.log("Welcome, Wizard the witch!");
  }

  // Practice 2 Task 1
  function determinePosition(x, y) {
    if (x > 0 && y > 0) {
      return "top right";
    } else if (x < 0 && y < 0) {
      return "bottom left";
    } else if (x > 0 && y < 0) {
      return "bottom right";
    } else if (x < 0 && y > 0) {
      return "top left";
    } else {
      return "in the middle";
    }
  }

  console.log(determinePosition(5, 5));
  console.log(determinePosition(-5, -5));
  console.log(determinePosition(5, -5));
  console.log(determinePosition(-5, 5));
  console.log(determinePosition(0, 0));

  // Practice 2 Task 2
  let life = 0;
  let time = 10;

  // Condition
  if (life <= 0 || time <= 0) {
    console.log("Game Over!");
  } else {
    console.log("Keep Playing!");
  }
})();

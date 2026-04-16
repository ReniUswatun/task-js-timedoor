(() => {
  // Practice 1 Task 2
  const currentScore = 1858;
  const xpMultiplier = 500;

  let remainder = currentScore % xpMultiplier;
  let scoreNeeded = xpMultiplier - remainder;
  console.log("Task 2:");
  console.log("Steve needs " + scoreNeeded + " more score to get the next XP.");
})();

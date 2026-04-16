(() => {
  for (let i = 0; i < 20; i++) {
    console.log("Reni");
  }

  for (let i = 1; i <= 20; i++) {
    console.log(i);
  }

  for (let i = 5; i <= 100; i += 5) {
    console.log(i);
  }

  const gameTimes = [2, 2, 3, 3, 1, 4, 5];
  const timeLimit = 2;
  let totalTime = 0;
  let exceededCount = 0;

  for (let i = 0; i < gameTimes.length; i++) {
    totalTime += gameTimes[i];
    if (gameTimes[i] > timeLimit) {
      exceededCount++;
    }
  }

  console.log(`Total time spent playing games: ${totalTime} hours`);
  console.log(`Number of times exceeded the limit: ${exceededCount}`);
})();

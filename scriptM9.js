(() => {
  // Meeting 9 - Nested For Loop
  for (let platform = 1; platform <= 3; platform++) {
    console.log(`Platform created ${platform}`);
    for (let carrot = 1; carrot <= 2; carrot++) {
      console.log(`--- Carrot ${carrot}`);
    }
  }

  // Meeting 9 - Conditional Loop
  let randomNumber;
  const expectedNumber = 5;

  do {
    randomNumber = Math.floor(Math.random() * 11);
    console.log(`Random number: ${randomNumber}`);
  } while (randomNumber !== expectedNumber);

  console.log(`Stopped at random number: ${randomNumber}`);
})();

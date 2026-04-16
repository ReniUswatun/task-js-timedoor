(() => {
  // TODO: This is for display my name in console
  console.log("TASK 1");
  console.log("Hello, My Name is Reni");

  //TODO: This is for display my favorite number in console
  console.log(15);

  //TODO: This is for display My dream in Web Page
  window.print("My dream is to become a great developer.");

  //TODO: Make Christmas Tree with loop
  function drawTree(height) {
    console.log("\nTASK 2");
    for (let i = 1; i <= height; i++) {
      let spaces = " ".repeat(height - i);
      let stars = "*".repeat(2 * i - 1);

      console.log(spaces + stars);
    }
    const trunkPosition = " ".repeat(height - 3);
    console.log(trunkPosition + "| | |");
  }

  // TODO:Function to draw fishes
  function drawFishes() {
    console.log("\nTASK 3");
    console.log("FISH FISH FISH");
    console.log("<><   <><");
    console.log("   <><");
    console.log("<><   <><");
  }

  // TODO: Function to draw a cat
  function drawCat() {
    console.log("\nTASK 4");
    console.log("MEAW MEAW");
    console.log(" /\\_/\\");
    console.log("( o.o )");
    console.log(" > ^ <");
    console.log("\n");
  }

  drawTree(5);
  drawFishes();
  drawCat();
})();

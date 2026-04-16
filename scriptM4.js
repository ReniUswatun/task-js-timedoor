(() => {
  // Task 1: Gojo's Mother Shopping List
  const shoppingList = [
    "Wheat bread",
    "Pasta",
    "Tomato sauce",
    "Lowfat Yogurt",
    "Butter",
  ];

  // Store wheat bread in a variable because important
  const importantToBuy = shoppingList[0];
  shoppingList[3] = "Soy Milk";
  const arrayLength = shoppingList.length;

  console.log("Task 1\nShopping List:", shoppingList);
  console.log("Important to buy:", importantToBuy);
  console.log("Array length:", arrayLength);

  // Task 2: Holiday Plans
  const holidayPlans = ["Paris", "Tokyo", "Sidney", "New York"];
  console.log("\nTask 2\nHoliday Plans:", holidayPlans);
  holidayPlans.push("Bali", "Hokkaido");
  console.log("Updated Holiday Plans:", holidayPlans);
})();

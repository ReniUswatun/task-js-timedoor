function square(side) {
  const size = Number(side ?? prompt("Enter side length for the square:"));

  if (!Number.isFinite(size) || size <= 0) {
    console.error("Invalid square side");
    return;
  }

  const area = size * size;
  const perimeter = 4 * size;

  console.log("---Square-----");
  console.log(`Area : ${area}`);
  console.log(`Perimeter : ${perimeter}`);
}

function rect(length, width) {
  const l = Number(length ?? prompt("Enter rectangle length:"));
  const w = Number(width ?? prompt("Enter rectangle width:"));

  if (!Number.isFinite(l) || !Number.isFinite(w) || l <= 0 || w <= 0) {
    console.error("Invalid rectangle size");
    return;
  }

  const area = l * w;
  const perimeter = 2 * (l + w);

  console.log("---Rectangle-----");
  console.log(`Area : ${area}`);
  console.log(`Perimeter : ${perimeter}`);
}

window.square = square;
window.rect = rect;

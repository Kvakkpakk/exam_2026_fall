// Gets a random item from an array
export function getRandomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// Gets a random integer in a range. Only used inside utils.js for now, so it isn't exported
function getRandomIntInRange(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Keeps a value between min and max.
export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

// Average of two random numbers, so values land near the middle more often than at the edges.
export function randomBell(min, max) {
  return Math.round((getRandomIntInRange(min, max) + randomInt(min, max)) / 2);
}
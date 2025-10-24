const data = [
  { firstName: "Allan",   lastName: "Able",      scores: [95, 85, 92, 98] },
  { firstName: "Amy",     lastName: "Alexander", scores: [80, 88, 100] },
  { firstName: "Betty",   lastName: "Barns",     scores: [70, 80, 90, 100] },
  { firstName: "Bob",     lastName: "Bones",     scores: [75, 85, 95, 85] },
  { firstName: "Cindy",   lastName: "Chase",     scores: [95, 90, 92, 98] },
  { firstName: "Charles", lastName: "Chips",     scores: [88, 99, 90] }
];

function stats(arr) {
  const seed = { min: arr[0], max: arr[0], sum: arr[0], n: 1 };
  const done = arr.slice(1).reduce((a, x) => ({
    min: x < a.min ? x : a.min,
    max: x > a.max ? x : a.max,
    sum: a.sum + x,
    n: a.n + 1
  }), seed);
  return { min: done.min, max: done.max, average: done.sum / done.n };
}

const result = data
  .filter(s => s.lastName[0].toUpperCase() === "C")
  .map(s => {
    const {min, max, average} = stats(s.scores);
    return { lastName: s.lastName, firstName: s.firstName, min, max, average: Number(average.toFixed(3)) };
  });

console.log(result);
document.getElementById("out").textContent = JSON.stringify(result, null, 2);

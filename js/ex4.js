const roster = [
  { firstName: "Allan",   lastName: "Able",      scores: [95, 85, 92, 98] },
  { firstName: "Amy",     lastName: "Alexander", scores: [80, 88, 100] },
  { firstName: "Betty",   lastName: "Barns",     scores: [70, 80, 90, 100] },
  { firstName: "Bob",     lastName: "Bones",     scores: [75, 85, 95, 85] },
  { firstName: "Cindy",   lastName: "Chase",     scores: [95, 90, 92, 98] },
  { firstName: "Charles", lastName: "Chips",     scores: [88, 99, 90] }
];

roster.forEach(r => { r.scores = r.scores.map(n => n + 5); });

const mean = arr => arr.reduce((s, n) => s + n, 0) / arr.length;

for (const r of roster) {
  r.scores.push(Number(mean(r.scores).toFixed(2)));
}

const out = document.getElementById("dump");
const lines = roster.map(r => {
  const csv = [r.lastName, r.firstName, ...r.scores].join(",");
  console.log(csv);
  return csv;
});
out.textContent = lines.join("\n");
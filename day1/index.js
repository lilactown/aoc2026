// Elves are trying to find the 6 type of things to load on the train
// The crates, boxes, etc. are labeled w/ ID of what they contain
// We're not sure what each ID means
// Input is a list of all IDs, index being the crate

const example = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

// Contraptions, gizmos, and apparatuses are most common
// Find the most common IDs in the list, then multiply
function freqs(xs) {
  const counts = new Map();
  for (const x of xs) {
    if (counts.has(x)) {
      counts.set(x, counts.get(x) + 1);
    } else {
      counts.set(x, 1);
    }
  }
  return counts;
}

function part1(input) {
  return [...freqs(input.split("\n")).entries()]
    .sort(([idA, countA], [idB, countB]) => {
      // sort the list descending by count
      if (countB < countA) return -1;
      if (countA < countB) return 1;
      return 0;
    })
    .slice(0, 3)
    .reduce((answer, [id, _count]) => answer * parseInt(id), 1);
}

part1(example);

const fs = require("node:fs");

part1(fs.readFileSync("input", "utf8"));

// Find the 3 least common IDs in the list, then multiply
function part2(input) {
  return [...freqs(input.split("\n")).entries()]
    .sort(([idA, countA], [idB, countB]) => {
      // sort the list ascending by count
      if (countB < countA) return 1;
      if (countA < countB) return -1;
      return 0;
    })
    .slice(0, 3)
    .reduce((answer, [id, _count]) => answer * parseInt(id), 1);
}

part2(example);

part2(fs.readFileSync("input", "utf8"));

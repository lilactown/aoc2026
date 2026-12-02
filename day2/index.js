const waypoints = ["r", "o", "y", "g", "b", "v"];
function distance(a, b) {
  // starting at index of a, move forward one position in the waypoints array
  // until we reach b, counting each move. if we move to the end of the array,
  // wrap around.
  if (a === b) return 6; // distance between self is always 6
  const m = waypoints.length;
  let i = waypoints.indexOf(a),
    x = waypoints[i],
    d = 0;
  while (x !== b) {
    i++;
    d++;
    x = waypoints[i % m];
  }
  return d;
}

function part1(program) {
  if (typeof program === "string") {
    program = program.split("");
  }
  let d = 0;
  let pos = "r";
  for (const next of program) {
    d += distance(pos, next);
    pos = next;
  }

  return d;
}

// recursive
function part1(program, d = 0, current = "r") {
  if (typeof program === "string") {
    program = program.split("");
  }
  if (program.length === 0) return d;
  const next = program[0];
  return part1(program.slice(1), d + distance(current, next), next);
}

part1("obbvb");
part1("roygbv");
part1("vbgyor");
part1("vvvvvv");

fs = require("node:fs");

part1(fs.readFileSync("input", "utf8"));

function moveElementByIndex(array, from, to) {
  const [el] = array.splice(from, 1);
  array.splice(to, 0, el);
  return array;
}

function part2(input) {
  const program = input.split("");

  // for each element until the end of the program
  // find the next element with the highest travel
  // move that element immediately after the current one
  // continue
  for (let i = -1; i < program.length - 1; i++) {
    const el = i >= 0 ? program[i] : "r"; // initial position "r"
    let farthest = i + 1;
    let d = distance(el, program[farthest]);

    for (let j = i + 2; j < program.length; j++) {
      const dnext = distance(el, program[j]);
      if (d < dnext) {
        d = dnext;
        farthest = j;
      }
    }
    moveElementByIndex(program, farthest, i + 1);
  }

  return part1(program);
}

// insight: the rearrangement is simply the program sorted by the distance of
// each element from the initial position "r"
function part2(input) {
  const program = input.split("").sort((a, b) => {
    const dA = distance("r", a);
    const dB = distance("r", b);
    if (dA < dB) return 1;
    if (dB < dA) return -1;
    return 0;
  });
  return part1(program);
}

part2("rybryb"); // rrbbyy, 32
part2("vrvbvg"); // rvvvbg, 33
part2("groovyyoyo"); // 55
part2("roygbvroygbvroygbv"); // 103

part2(fs.readFileSync("input", "utf8"));

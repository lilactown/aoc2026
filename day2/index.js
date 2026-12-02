const waypoints = ["r", "o", "y", "g", "b", "v"];
function distance(a, b) {
  const m = waypoints.length;
  let i = waypoints.indexOf(a),
    x, // don't initialize x until we're in the loop to avoid a == b -> 0
    d = 0;
  while (x !== b) {
    i++;
    d++;
    x = waypoints[i % m];
  }
  return d;
}

function part1(input) {
  let d = 0;
  let pos = "r";
  for (const next of input.split("")) {
    d += distance(pos, next);
    pos = next;
  }

  return d;
}

part1("obbvb");
part1("roygbv");
part1("vbgyor");
part1("vvvvvv");

fs = require("node:fs");

part1(fs.readFileSync("input", "utf8"));

function travel(start, d) {
  return waypoints[(waypoints.indexOf(start) + d) % waypoints.length];
}

function moveElementByIndex(array, from, to) {
  const [el] = array.splice(from, 1);
  array.splice(to, 0, el);
  return array;
}

function part2(input) {
  let program = input.split("");

  // naively rearrange program by looping for each position
  for (let i = 0; i < program.length; i++) {
    const el = program[i];
    // for each element until the end of the program
    // find the next element with the highest travel
    // move that element immediately after the current one
    // continue
  }
}

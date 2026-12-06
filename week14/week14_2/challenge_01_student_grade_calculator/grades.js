// grades.js: Student Grade Calculator CLI (Yang Kaijing Charmine, 202699477)
//
// Run with:  node grades.js
//      or:   node grades.js <input.json> <output.json>
//
// 1. Reads students.json   2. Averages each student's scores
// 3. Gives a letter grade  4. Writes grades.json   5. Prints a table

const fs = require('fs/promises');
const path = require('path');

const inputFile = path.resolve(process.argv[2] || path.join(__dirname, 'students.json'));
const outputFile = path.resolve(process.argv[3] || path.join(__dirname, 'grades.json'));

// 3. Grade boundaries, checked from the top down
const GRADES = [
  { grade: 'A', min: 90 },
  { grade: 'B', min: 80 },
  { grade: 'C', min: 70 },
  { grade: 'D', min: 60 },
  { grade: 'F', min: -Infinity }
];

function getGrade(average) {
  return GRADES.find((g) => average >= g.min).grade;
}

// 2. Average, rounded to 2 decimal places
function average(scores) {
  const sum = scores.reduce((total, score) => total + score, 0);
  return Math.round((sum / scores.length) * 100) / 100;
}

// Check the file's contents before using them, so a typo gives a clear message
function validate(students) {
  if (!Array.isArray(students) || students.length === 0) {
    throw new Error('the file must contain a non-empty array of students');
  }
  students.forEach((s, i) => {
    const where = `student #${i + 1}`;
    if (!s || typeof s.name !== 'string' || !s.name.trim()) throw new Error(`${where} needs a "name"`);
    if (!Array.isArray(s.scores) || s.scores.length === 0) throw new Error(`${s.name} needs a non-empty "scores" array`);
    if (!s.scores.every((n) => typeof n === 'number' && n >= 0 && n <= 100)) {
      throw new Error(`${s.name}'s scores must all be numbers from 0 to 100`);
    }
  });
}

// Korean (and other wide) characters take 2 columns in a terminal,
// so measure the display width instead of .length to keep the table lined up
function displayWidth(text) {
  let width = 0;
  for (const ch of String(text)) {
    width += /[ᄀ-ᅟ⺀-꓏가-힣豈-﫿︰-﹏＀-｠￠-￦]/.test(ch) ? 2 : 1;
  }
  return width;
}
const padEnd = (text, width) => String(text) + ' '.repeat(Math.max(0, width - displayWidth(text)));
const padStart = (text, width) => ' '.repeat(Math.max(0, width - displayWidth(text))) + String(text);

// 5. Print a formatted table with box-drawing borders
function printTable(results) {
  const columns = [
    { title: 'Name', width: Math.max(4, ...results.map((r) => displayWidth(r.name))), align: 'left', get: (r) => r.name },
    { title: 'Scores', width: Math.max(6, ...results.map((r) => displayWidth(r.scores.join(', ')))), align: 'left', get: (r) => r.scores.join(', ') },
    { title: 'Average', width: 7, align: 'right', get: (r) => r.average.toFixed(2) },
    { title: 'Grade', width: 5, align: 'right', get: (r) => r.grade }
  ];
  const line = (left, mid, right) => left + columns.map((c) => '─'.repeat(c.width + 2)).join(mid) + right;
  const row = (cells) => '│' + cells.map((cell, i) => ` ${columns[i].align === 'right' ? padStart(cell, columns[i].width) : padEnd(cell, columns[i].width)} `).join('│') + '│';

  console.log(line('┌', '┬', '┐'));
  console.log(row(columns.map((c) => c.title)));
  console.log(line('├', '┼', '┤'));
  results.forEach((r) => console.log(row(columns.map((c) => c.get(r)))));
  console.log(line('└', '┴', '┘'));
}

async function main() {
  // 1. Read and parse the input file
  let students;
  try {
    students = JSON.parse(await fs.readFile(inputFile, 'utf8'));
  } catch (err) {
    if (err.code === 'ENOENT') throw new Error(`cannot find ${path.basename(inputFile)}. Create it next to grades.js first.`);
    if (err instanceof SyntaxError) throw new Error(`${path.basename(inputFile)} is not valid JSON (${err.message})`);
    throw err;
  }
  validate(students);

  // 2 + 3. Average and grade for each student
  const results = students.map((s) => {
    const avg = average(s.scores);
    return { name: s.name.trim(), scores: s.scores, average: avg, grade: getGrade(avg) };
  });

  // 4. Write grades.json (pretty-printed, with a small summary)
  const classAverage = average(results.map((r) => r.average));
  const distribution = Object.fromEntries(GRADES.map((g) => [g.grade, results.filter((r) => r.grade === g.grade).length]));
  const report = { generatedAt: new Date().toISOString(), classAverage, distribution, students: results };
  await fs.writeFile(outputFile, JSON.stringify(report, null, 2) + '\n', 'utf8');

  // 5. Print the table and summary
  console.log(`\n📊 Student Grades (${results.length} students)\n`);
  printTable(results);
  const top = results.reduce((best, r) => (r.average > best.average ? r : best));
  console.log(`\nClass average: ${classAverage.toFixed(2)} (${getGrade(classAverage)})`);
  console.log(`Top student:   ${top.name} (${top.average.toFixed(2)})`);
  console.log('Grades:        ' + Object.entries(distribution).map(([g, n]) => `${g}: ${n}`).join('  '));
  console.log(`\n✅ Results written to ${path.relative(process.cwd(), outputFile) || outputFile}`);
}

main().catch((err) => {
  console.error(`❌ Error: ${err.message}`);
  process.exitCode = 1;
});

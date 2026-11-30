// Judged one-line entry for make.fun.
// This program writes the judged line for the make.fun deadline-excuse bounty.
const fs = require('node:fs');
const path = require('node:path');

// The one line that gets graded — no extra words, no trailing newline.
const judgedLine = "I'd blame the dog, but she was in the meeting taking better notes than me";

// Resolve the destination folder (falling back to /output) relative to this script.
const folderFromEnv = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const outputFolder = path.resolve(__dirname, folderFromEnv);
fs.mkdirSync(outputFolder, { recursive: true });

// Write only entry.txt as UTF-8.
const destination = path.join(outputFolder, 'entry.txt');
fs.writeFileSync(destination, judgedLine, 'utf8');

console.log('Destination: ' + destination);
console.log('Character count: ' + judgedLine.length);

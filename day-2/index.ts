import { open } from 'node:fs/promises';


const dataUrl = new URL('./data.txt', import.meta.url);
const file = await open(dataUrl, 'r');

let line:string = '';

try {
  for await (const content of file.readLines()) {
    line = content;
  }
} finally {
  await file.close();
}
const letters = ['r','o','y','g','b','v'];
const sortLet = ['r','v','b','g','y','o'];
line = line.split('').sort((a,b) => sortLet.findIndex(i => i === a) - sortLet.findIndex(i => i === b)).join('');

console.log(line)
let lastLetter = 'r';
let distance = 0;

for (const c of line) {
  distance += calDiff(lastLetter, c);
  lastLetter = c;
}

console.log("distance", distance)

function calDiff(curretChar: string, nextChar: string): number {
  const index = letters.findIndex(a => a === curretChar);
  const remainingLetters = letters
    .slice(index + 1)
    .concat(letters.slice(0, index + 1));

  return remainingLetters.findIndex(a => a === nextChar) + 1;
}
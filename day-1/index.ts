import { open } from 'node:fs/promises';


const dataUrl = new URL('./data.txt', import.meta.url);
const file = await open(dataUrl, 'r');

const hashMap = new Map();
try {
  for await (const itemId of file.readLines()) {
    const itemCount = hashMap.get(itemId) ?? 0;
    console.log(itemCount)
    hashMap.set(itemId, itemCount + 1);
  }
} finally {
  await file.close();
}

// Part a ( ge)
// const sortedArray = Array.from(hashMap).sort((a:[string, number], b:[string, number])  => a[1] - b[1]).reverse();
// Part b
const sortedArray = Array.from(hashMap).sort((a:[string, number], b:[string, number])  => a[1] - b[1]);

console.log("Num 1", sortedArray);
console.log("Num 2", sortedArray[1]);
console.log("Num 3", sortedArray[2]);

const result = sortedArray[0][0] * sortedArray[1][0] * sortedArray[2][0];

console.log("Result " + result)
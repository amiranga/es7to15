// modern-js-features.js
// Modern JavaScript Features from ES7 → ES15
// Node 22 ready

// ------------------ ES7 / ECMAScript 2016 ------------------
// Array.includes()
console.log('[ES7] Array.includes():', [1, 2, 3].includes(2)); // true

// Exponentiation operator **
console.log('[ES7] Exponentiation **:', 2 ** 3); // 8

// ------------------ ES8 / ECMAScript 2017 ------------------
// Async / Await (fetch example)
async function fetchData() {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos/1');
  const data = await res.json();
  console.log('[ES8] async/await fetch:', data);
}
fetchData();

// Object.values() and Object.entries()
const obj = { a: 1, b: 2 };
console.log('[ES8] Object.values:', Object.values(obj)); // [1,2]
console.log('[ES8] Object.entries:', Object.entries(obj)); // [['a',1], ['b',2]]

// String padding
console.log('[ES8] padStart:', '5'.padStart(3, '0')); // '005'
console.log('[ES8] padEnd:', '5'.padEnd(3, '0'));     // '500'

// ------------------ ES9 / ECMAScript 2018 ------------------
// Object rest/spread
const { a, ...rest } = { a: 1, b: 2, c: 3 };
console.log('[ES9] object rest:', rest); // {b:2, c:3}

// Async iteration fixed
async function printAsync(array) {
  for await (const item of array.map(x => Promise.resolve(x))) {
    console.log('[ES9] async iteration:', item);
  }
}
printAsync([1, 2, 3]);

// Promise.finally()
Promise.resolve('Success')
  .then(result => console.log('[ES9] Promise.finally success:', result))
  .catch(err => console.error(err))
  .finally(() => console.log('[ES9] Promise.finally always runs'));

Promise.reject('Error here')
  .catch(err => console.log('[ES9] Promise.finally error caught:', err))
  .finally(() => console.log('[ES9] Promise.finally cleanup'));

// ------------------ ES10 / ECMAScript 2019 ------------------
// Array.flat() / flatMap()
console.log('[ES10] flat:', [1, [2, 3]].flat()); // [1,2,3]
console.log('[ES10] flatMap:', [1,2,3].flatMap(x => [x, x*2])); // [1,2,2,4,3,6]

// Object.fromEntries()
console.log('[ES10] fromEntries:', Object.fromEntries([['a',1],['b',2]])); // {a:1,b:2}

// String trimStart / trimEnd
console.log('[ES10] trimStart:', '  hello  '.trimStart()); // 'hello  '
console.log('[ES10] trimEnd:', '  hello  '.trimEnd());     // '  hello'

// Optional catch binding
try { throw new Error('Oops'); } catch { console.log('[ES10] optional catch'); }

// ------------------ ES11 / ECMAScript 2020 ------------------
// BigInt
const big = 123456789012345678901234567890n;
console.log('[ES11] BigInt:', big);

// Nullish coalescing ??
const x = null ?? 5;
console.log('[ES11] nullish coalescing:', x); // 5

// Optional chaining ?.
const nestedObj = { a: { b: 2 } };
console.log('[ES11] optional chaining:', nestedObj?.a?.b); // 2
console.log('[ES11] optional chaining:', nestedObj?.c?.b); // undefined

// Promise.allSettled()
Promise.allSettled([Promise.resolve(1), Promise.reject('err')])
  .then(res => console.log('[ES11] allSettled:', res));

// ------------------ ES12 / ECMAScript 2021 ------------------
// Logical assignment operators
let a1 = 1; a1 ||= 5; // remains 1
let b1 = 0; b1 ||= 5; // becomes 5
console.log('[ES12] logical assignment a1:', a1, 'b1:', b1);

// Numeric separators
const num = 1_000_000;
console.log('[ES12] numeric separators:', num);

// String.replaceAll()
console.log('[ES12] replaceAll:', 'foo bar foo'.replaceAll('foo', 'baz')); // 'baz bar baz'

// Promise.any()
Promise.any([Promise.reject(0), Promise.resolve(1)]).then(res => console.log('[ES12] Promise.any:', res));

// ------------------ ES13 / ECMAScript 2022 ------------------
// Top-level await works in Node 22
const res = await fetch('https://jsonplaceholder.typicode.com/todos/1');
const data = await res.json();
console.log('[ES13] top-level await fetch:', data);

// Class fields (public/private)
class Person {
  name = 'Pakaya';
  #secret = 42;
  reveal() { return this.#secret; }
}
const p = new Person();
console.log('[ES13] class fields:', p.name, p.reveal());

// Array.prototype.at()
console.log('[ES13] array.at:', [10,20,30].at(-1)); // 30

// Object.hasOwn()
console.log('[ES13] Object.hasOwn:', Object.hasOwn({a:1}, 'a')); // true

// ------------------ ES14 / ECMAScript 2023 ------------------
// Array findLast / findLastIndex
console.log('[ES14] findLast:', [1,2,3,4].findLast(x => x%2===0)); // 4
console.log('[ES14] findLastIndex:', [1,2,3,4].findLastIndex(x => x%2===0)); // 3

// Hashbang (for Node scripts) - example, not executed
// #!/usr/bin/env node

// ------------------ ES15 / ECMAScript 2024–2025 ------------------
// Temporal API via polyfill
import { Temporal } from '@js-temporal/polyfill';
const dt = Temporal.PlainDate.from('2025-10-29');
console.log('[ES15] Temporal:', dt.day); // 29

// Record & Tuple (experimental, commented out)
// const r = #{ a:1, b:2 }; // Record
// const t = #[1,2,3];      // Tuple
// console.log('[ES15] Record & Tuple:', r, t);

console.log('All examples executed successfully!');

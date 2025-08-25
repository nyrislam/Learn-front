// const x = [1, 3, 4, 1,]
// let z = x[0]

// for (let i=0; i<x.length; i++){
//  if (x[i]>z)
//   z = x[i]
// }
// console.log(z)
const arr = [1, 3, 1, 3, 2, 1,9,9];
const freq = {};

for (let i = 0; i < arr.length; i++) {
  let num = arr[i];

  if (freq[num] === undefined) {
    freq[num] = 1;
  } else {
    freq[num] += 1;
  }
}
console.log(freq);

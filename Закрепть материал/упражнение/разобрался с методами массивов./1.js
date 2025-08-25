// // 1
// const fruits = ['Apple', 'Banana', 'Mango']

// fruits.unshift('firstArange')
// fruits.push('lastOrange')

// const firstObj = fruits.shift(1)
// const lastObj = fruits.pop(fruits.length)

// console.log(fruits)
// console.log(firstObj)
// console.log(lastObj)

// // 2
// const languages = ['Python', 'C++', 'Rust', 'JavaScript']

// const indexRust=languages.indexOf('Rust')

// const newRust=languages.with(indexRust,'TypeScript')

// console.log(languages, indexRust, newRust)
// //3
// const numbers = [5, 12, 8, 1, 99]

// const lol=numbers.toSorted()
// const lolk=numbers.toReversed()
// console.log(numbers)
// console.log(lol, lolk)

//4
// const products = [
//   {name: 'Phone', price: 1000},
//   {name: 'Laptop', price: 3000},
//   {name: 'Mouse', price: 25},
//   {name: 'Monitor', price: 200},
// ]
// const filt = products.filter(function(p){
//     return p.price>500
// })
// let sumic=0
// const sum = filt.forEach(function(){
//     return sumic+=filt.price
// })
// console.log(filt)
// console.log(sum)

//  5
// const numbers = [1, 2, 3, 4, 5]
// //     const aaa = numbers.map(function(p){
// //         if(p % 2 == 0){ 
// //         // 1 % 2 === 1  // потому что 1 / 2 = 0.5 и остаток 1 в 1 не поместися 2 поэтому остаток 1
// //         // 2 % 2 === 0  // потому что 2 / 2 = 1 и остаток 0 в 2 поместися 2 поэтому остаток 0 
// //         // 3 % 3 === 1  // потому что 3 / 2 = 1.5 и остаток 1 в 3 не поместися 2 поэтому остаток 1
// //             return null
// //         }
// //         return p*2
// //     })
// // console.log(numbers)
// // console.log(aaa)

//     const res = numbers
//         .filter(p => p % 2 !== 0)
//         .map(p => p*2)
// console.log(res)

//  6
// const tools = ['hammer', 'screwdriver', 'wrench']
//     const x = tools.find(function(p){
//         return p=='screwdriver'
//     })
//     const z = tools.find(function(p){
//         return p=='saw'?'':console.log('пизда нету saw'),tools.push('saw')
//     })
// console.log(x,z)
// console.log(tools)

// const tools = ['hammer', 'screwdriver', 'wrench']
//     const f = tools.find(x => x==='screwdriver')
//     const j = tools.find(x => x==='saw')
//         if(!j){
//             tools.push('saw')
//         }

// console.log(tools)
// console.log(f,j)

// // 7
// const string = 'Hello'
// const reversed = string.split('').reverse().join('')

// console.log(reversed)
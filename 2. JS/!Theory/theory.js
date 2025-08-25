/* =========== Operators ===============
let a = 10 
let b = 5
let c = 32

// c = c + a
// c = c - a
// c = c * a
// c = c/a

// c+=a 
// c-=a
// c*=a
// c/=a

// c=c**2
================= end =================
*/
/* ============= DataTypes =============
const age = 29 //Number
const name ='Nyrik' //string
const isCool = true //Boolean
let x // undefined
// null
// console.log(typeof (1/x))
// console.log(typeof (NaN))
================== end ===================
*/
/*======== Priority ===========
const fullAge = 19
const birthYear = 2006
const currentYear = 2025
// > < >= <=
const isFullAge = currentYear - birthYear <= fullAge
// console.log(isFullAge)

const num1 = 42
const num2 = '42'
console.log(num1 === num2) // if == true проверят данные | if === false проверят данные и тип данных
============== end ===============
*/
/*========= Array - Массивы =========
// массив это контенер в виде [] или new Array(1,2,3,4,15,20)
const array=[1,2,3,4,15,20] 
// в массиве считается [0 , 1, 2, 3, и тд] если хочу чтобы ввыводило 3 то это по счету 2 в массиве
// const arrayString=['a','b','c']
// const array = new Array(1,2,3,4,15,20)
// console.log(array.length) выводит в консоль масивы и длину массива = (lenght)

console.log(array[2])
console.log(array[array.length-1]) //array[6-1] так как array.length он высчитывает длину массива он пишет 6 а по индексу нету 6ого индекса
array[0]='lol' // меняет 1 на lol 
array[array.length] = 'pis' // добовляет pis в последний элемент массива, хз но нежелательно
console.log(array)
============== end ===============
*/
/*======= Object theory ========
const person = {
    firsName: 'Nyrik',
    lastName: 'Shayah',
    year: '2006',
    hasGirlfriend: false,
    languages: ['ru', 'en'],
    getFullName: function(){
        console.log(person.firsName+' '+person.lastName)
    }
}
person.getFullName()
console.log(person.firsName)
console.log(person['languages'])
const key='hasGirlfriend'
console.log(person[key])
person.hasGirlfriend=true
console.log(person[key])
console.log(typeof person)
================ end =================
*/

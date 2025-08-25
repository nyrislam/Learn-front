// const name = ['Nyrik','Ilas','Zak','Aiz']

// const people=[ // обьект с  массивами 
//     {name:'Nyrik',budget:4200},
//     {name:'Ilas',budget:14100},
//     {name:'Zak',budget:300},
//     {name:'Aiz',budget:7520},
// ]

/* =========  добоалят в массива ===========

name.push('Dima')// добоалят в конец массива
name.unshift('Dima')// добоалят в начяло массива // также весь массив меняет свой индекс на +1

================= end ================= 
*/ 

/* ========  удаляет массив ========

name.shift()// удаляет первый элемент из массива Nyrik

const firstName=name.shift()// 1 индекс=(0) массива мы сохраняем в firstName
const firstNameLast=name.pop()// последнии массив мы сохраняем в firstNameLast

console.log('Name: ',name, firstName, firstNameLast)

================= end ================= 
*/

/* ============= порядок массива ===========

// console.log('reverse',name.reverse())//в обратном порядке
// console.log('reverse',name)// из name.reverse() массив изменился в обратном порядке 

const toReversed=name.toReversed()
console.log('toReversed',toReversed) // в обратном порядке но возвращает 
console.log('toReversed',name) // из name.toReversed() массив не изменился в обратном порядке, потому-что name.toReversed() возвращает

================= end ================= 
*/

/* ============= соритирует =============
const letters=['c','d','a','b']
console.log(letters)
// console.log(letters.sort()) // соритирует от a да z или от 1 до 9
// console.log(letters) // из letters.sort() массив изменился в соритировке 

// console.log('toSorted',letters.toSorted(function(a,b){ // соритирует от a да z или от 1 до 9 но возвращает подробнее ё
//     return a.charCodeAt(0)-b.charCodeAt(0)
// }))  
console.log('toSorted',letters.toSorted()) // соритирует от a да z или от 1 до 9 но возвращает 
 
console.log('toSorted',letters) // из letters.toSorted() массив не изменился в соритировке 
================= end ================= 
*/

/* ============= удалет ============= 

//  console.log(name.splice(1,2)) // удалет 
console.log(name.toSpliced(0,2)) // удалет возвращает
console.log(name)

================= end ================= 
*/

/* ============= наход по индексу ==========

// старый поджод 

const greatMan = 'Nyrik' // переменая с таким же названием как в массиве 
const index = name.indexOf(greatMan) // name.indexOf находит индекс ===Nyrik в массиве 

console.log(index) // индекс показывает 
name[index]='Nyrislam' // задаем новое содержание 

console.log(name[index]) // содержимое по индексу показывает 
console.log(name)

// новый поджод 

const greatMan = 'Nyrik' // переменая с таким же названием как в массиве 
const index = name.indexOf(greatMan) // name.indexOf находит индекс ===Nyrik в массиве 

const newName = name.with(index,'Nyrislam') // name.with(индекс, на что меняем)

// console.log(name)
// console.log(newName)

const allNames = name.map(function(names, index){
    // .map перебирает массив и возвращает новый массив
    // names — это текущий элемент массива (например: 'Alex', 'John' и т.д.)
    // index — это индекс текущего элемента (0, 1, 2, ...)
    if (index === 1){ // если индекс === 1 (то есть 2-й элемент массива)
        return 'Ilas Pidoras' // возвращаем новое значение вместо оригинального
    }
    return names // иначе возвращаем имя без изменений
}) // по дефолту там return undefined если нет return ...
console.log(allNames) // выводим новый массив

================= end ================= 
*/

/* ============= проверяет =============

console.log(name.includes('Nyrik')) // проверят есть ли значение если да то true если нет то false напрмер Nyrik
console.log(name.indexOf('Nyrik')) // проверят есть ли значение если да то 1 если нет то -1 напрмер Nyrik
console.log(name.indexOf('Nyrik') !==-1) // болгодоря !== проверяет если не -1 то true если -1 то false

================= end ================= 
*/

/* =========== наход массива в обекте ==========

// console.log(people.indexOf({budget:7520})) // будет -1 так как обьект сложная значение 
let findPeople // пустая изменяемая переменая 
for (let person of people){ // цикл по нахождению people с budget:7520
    if(person.budget === 7520){
        findPeople=person // присваеваем найденый в findPeople
    }
}
console.log(findPeople)

const findPeople=people.find(function(person){ // замена includes для работы с сложными значениями
    return person.budget===7520
    // if(person.budget===7520){
    //     return true 
    // }
})

const findPeopleIndex=people.findIndex(function(person){ // замена indexOf для работы с сложными значениями
    return person.budget===7520 
})

console.log(findPeople, 'наход по индексу ',people[findPeopleIndex])
console.log('наход по индексу ',people[findPeopleIndex])
console.log('менять по индексу ',people.with(findPeopleIndex,'ebat lox'))

const finded =people.find((p) => p.budget===7520) // однострочный код для find

console.log(finded)

================= end ================= 
*/

/* ======== filter ========

const filtr=people.filter(function(p){ // фильр ищет budget>4200
    return p.budget>4200
})
console.log(filtr)

================= end ================= 
*/

/* ======== forEach ========

let sumBudget=0
filtr.1(function(p){ // суммирет 
    sumBudget += p.budget
})
console.log(sumBudget)

================= end ================= 
*/

// Пример функцианального кода 

// const byBudget=(p)=>p.budget > 5000
// const pickBudget=(p)=>p.budget

// const sunBudget=people
//     .filter(byBudget)
//     .map(pickBudget)
//     .reduce((acc,p)=>acc+p,0) 
//     'function' = '=>' 
//     например: function(a, b) { return a + b } и (a, b) => a + b

// console.log(sunBudget)

// const string = 'Loll'
// const reversed = string
//     .split('')
//     .toReversed()
//     .join()
// console.log(reversed)
// // ======= Function Decloration =======
// // Объявление функции
// function greet(name){           // Функция создаётся с ключевым словом function.
//     console.log('hello - ', name)  // Её можно вызывать до её объявления в коде.
// }

// // ======= Function Expression =======
// // Функция в виде выражения
// const greet2 = function (name){ // Функция записана в переменную.
//     console.log('2 hello - ', name) // Её можно вызвать только после объявления.
// }

// greet('Nyrik')
// greet2('Nyrik2')

// // console.dir(typeof greet)

// // ======= Anonym Function ======
// // Анонимная функция
// // setTimeout(function(){ // Функция без имени.
// //     console.log('Timeout')
// // }, 1500) // Часто используется как «одноразовая» для таймеров или событий.

// // let counter = 0
// // const x = setInterval(function(){ // setInterval — повторяет код через каждые 1000 мс (1 сек).
// //     if(counter===5){
// //         clearInterval(x) // clearInterval — останавливает цикл после 5 раз.
// //     }else{
// //         console.log(++counter)
// //     }
// // }, 1000)

// // ====== Arrow functions ======
// function greet(name){
//     console.log('Hello ', name)
// }
// const arrow = (name, age) => {
//     console.log('Hello ', name ,age)
// }
// const arrow2 = (name, age) => console.log('Hello ', name ,age) // Короткая запись функции.

// function pow(num, exp){
//     return Math.pow(num, exp) // Функция с return в одну строку.
// }

// const pow2 =(num, exp) => Math.pow(num, exp)

// arrow2('Nyrik','12')

// console.log(pow2(2, 5))

// // ====== Default Parametrs =======
// const num = (a = 42, b = a / 2) => a + b // Если не передать аргументы, будет: a = 42, b = 42 / 2 = 21
// // console.log(num(42,2))
// // console.log(num()) // 42 + undefined = NaN

// function sumAll(...number){ //  Rest-параметры  ...number собирает все переданные числа в массив
//              // ...rest — собирает много аргументов в массив.

//     // let res = 0
//     // for (let num of number){ // for проходит по массиву и суммирует все элементы
//     //     res += num
//     // }
//     // return res
    
//     return number.reduce((acc, cur)=>(acc+=cur),0) // reduce проходит по массиву и суммирует все элементы
// }

// console.log(sumAll(1,2,3,4,5))


// // Closures 
// // Замыкания
// function createPerson(name){
//     return function(lastName){ // Функция createPerson возвращает другую функцию
//         console.log(name,lastName) // Эта внутренняя функция помнит переменную name, даже после того как createPerson уже завершилась
//     }
// }

// const addlastName = createPerson('Nyrik')
// addlastName('Shaia')  // Выведет: Nyrik Shaia

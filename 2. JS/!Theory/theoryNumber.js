// const num = 42 // integer 
// const float =42.42 // folat
// const pow = 10e3 // 10^3
// const big = 1_000_000 // можно добавть _ для удобсьтва

// console.log(Number.MAX_SAFE_INTEGER)    //  Максемальное значение в js
// console.log(Math.pow(2, 53) - 1)        //  Максемальное значение в js
// console.log(Number.MIN_SAFE_INTEGER)    //  Минимальное значение в js
// console.log(Number.MAX_VALUE)           //  Максемальное значение в js
// console.log(Number.MIN_VALUE)           //  Минимальное значение в js
// console.log(Number.POSITIVE_INFINITY)   //  Положительная Бесконечнось
// console.log(Number.NEGATIVE_INFINITY)   //  Отицательная Бесконечнось
// console.log(1 / 0)                      //  Бесконечнось
// console.log(Number.isFinite(Infinity))  //  Бесконечнось
// const weird = 23 / undefined            //  NaN
// console.log(Number.isNaN(weird))        //  проверка isNaN
// console.log(Number.isNaN(12))           //  проверка isNaN

// const strInt = '42'                      // целое цисло 
// const strFloat = '42.42'                 // целое с чслом после точки  
// console.log(Number(strInt))              // целое цисло
// console.log(Number(strFloat))            // целое с чслом после точки  
// console.log(Number.parseInt(strInt))     // parseInt для целое цисло 
// console.log(parseFloat(strFloat))        // parseFloat для целое с чслом после точки
// console.log(+strFloat, +strInt)          // легко приводить из строки в число с помощю +

// console.log(parseFloat(0.2+0.1).toFixed(10)) // фикс большвх чиссел плсле точкуи 

// ========== Big Int ========== 

// console.log(BigInt(Number.MAX_SAFE_INTEGER)+5345623462n)
// console.log(-32n)
// // console.log(42.32n) //error
// // console.log(10n - 4) //error
// console.log(parseInt(10n) - 4) // no error
// console.log(10n - BigInt(4))  // no error
// console.log(5n/2n) // буде 2 

// ==========  Math ========== 

// console.log(Math.E)  // число е
// console.log(Math.PI) // число пи 

// console.log(Math.sqrt(25)) // квадратного корень √25 = 5
// console.log(Math.pow(2, 3)) // Степень (2)^3
// console.log(Math.abs(-34))   // abs удаляет знак "минус" у отрицательных чисел.
// console.log(Math.max(2, 5, 42, 199, 0)) // ищет максимальное число 
// console.log(Math.min(2, 5, 42, 199, 0)) // ищет минимальное число 
// console.log(Math.floor(3.5)) // округляет число в меньшую сторону до ближайшего целого.
// console.log(Math.ceil(3.5))  // округляет число в большую сторону до ближайшего целого числа.
// console.log(Math.round(3.4)) // округление производится до ближайшего целого числа, но часто есть возможность указать количество десятичных знаков, до которых нужно округлить. 
// console.log(Math.trunc(3.5)) // используется для работы с числами с плавающей точкой, когда нужно получить только целое значение без округления.

// console.log(Math.random()) // случяйные числа

// function getNumber(min,max){
//     return Math.floor(Math.random() * (max - min + 1) + min) // пример использования случяйные числа
// }

// const num1 = getNumber(10, 100)
// console.log(num1)
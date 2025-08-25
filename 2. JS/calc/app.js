let num = 42 //number число
// let — переменная, значение можно менять| num название переменой | 42 данные | ; - хз зачем
let firstName = 'Nyrislam' //string строка
// let — переменная, значение можно менять| firstName название переменой | '...' - нужно для строчки писать 
const youSad = true //boolean логическое значение
// const — постоянная, менять значение нельзя | youSad название переменой | true данное может быль только true или false 

// firstName = 'Ilyas'
// youSad = false //будет ошибка иза const

/* Что можем
let $ = 'test'
let $num = 42
let _ = 43
let _num = 32
let my_num = 32 // bad
let myNum = 32 // good
*/

/*запрещеные
let 32num = '11'
let my-num = 1 
let false or const or let or  = 1 назывть как слежебные нерьзя
*/

// alert(firstName) 
// console.log('test',num, firstName, youSad)
/*
console.log(num+10)
console.log(num-10)
console.log(num*10)
console.log(num/10)
console.log(num)

let num2 = num + 10
console.log(num,num2)
num = num2 - num
num2 = num2 + 1
console.log(num, num2)

let num3 = (num + 10) * 2 / 3 - 1
console.log(num3)
*/

// const fullName = firstName + ' Shayahnetov'
// const fullName = firstName + ' ' + 'Shayahnetov'
// console.log(fullName)

const result = document.getElementById('result')
const input1 = document.getElementById('input1')
const input2 = document.getElementById('input2')
const submit = document.getElementById('submit')
const plus = document.getElementById('plus')
const minus = document.getElementById('minus')
const ymnozh = document.getElementById('ymnozh')
const delim = document.getElementById('delim')
let action = '+'

// console.log(input1.value)

// console.log(result)
// console.log(result.textContent)
// result.textContent = 42

// const sum = Number(input1.value) + Number(input2.value)
// result.textContent = sum
// console.log(typeof sum)

plus.onclick = function (){
    action = '+'
}
minus.onclick = function (){
    action = '-'
}
ymnozh.onclick = function (){
    action = '*'
}
delim.onclick = function (){
    action = '/'
}

function printResult (resultat){
    // console.log(resultat)
    if (resultat < 0) {
        result.style.color ='red'
    } else {
        result.style.color='green'
    }
    result.textContent = resultat
}

function computeNumberWithAction(inp1, inp2, actionSybol){
    const num1 = +inp1.value
    const num2 = +inp2.value
    console.log(typeof inp1.value, inp1.value, typeof inp2.value, inp2.value)
    debugger
    if (actionSybol == '+'){
        return x = num1 + num2
    }
    if (actionSybol == '-'){
        return num1 - num2
    }
    if (actionSybol == '*'){
        return num1 * num2
    }
    if (actionSybol == '/'){
        return num1 / num2
    }
    debugger
}

submit.onclick = function () {
    const result = computeNumberWithAction(input1, input2, action)
    printResult(result)
    /*
    // if (action == '+') {
    //     const sum = Number(input1.value) + Number(input2.value)
    //     printResult(sum)
    // }
    // else if (action == '-') {
    //     const sum = Number(input1.value) - Number(input2.value)
    //     printResult(sum)
    // }
    */
}
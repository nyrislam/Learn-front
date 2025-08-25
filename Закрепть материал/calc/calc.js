const num1Val = document.querySelector("#num1")
const num2Val = document.querySelector("#num2")
const plusVal = document.querySelector("#plus")
const minusVal = document.querySelector("#minus")
const ymlozhVal = document.querySelector("#ymlozh")
const delimVal = document.querySelector("#delim")
const resultVal = document.querySelector("#result")
const claerVal = document.querySelector("#claer")
const sumVal = document.querySelector("#sum")
let accum = '*'

plusVal.onclick = function(){
    accum = '+'
}
minusVal.onclick = function(){
    accum = '-'
}
ymlozhVal.onclick = function(){
    accum = '*'
}
delimVal.onclick = function(){
    accum = '/'
}

sumVal.onclick = function(){
    resultVal.innerHTML=''
    resultVal.insertAdjacentHTML('beforeend', toHtml(sum(accum, num1Val, num2Val)))
}
claerVal.onclick = function(){
    resultVal.innerHTML=''
}

function sum (accum, inp1, inp2){
    const num1 = +inp1.value
    const num2 = +inp2.value
    if (accum === '+'){
        return num1 + num2
    } else if (accum === '-'){
        return num1 - num2
    } else if (accum === '*'){
        return num1 * num2
    } else if (accum === '/'){
        return num1 / num2
    }
}

function toHtml(sum){
    return `
    <p>${sum}</p>
    `
}
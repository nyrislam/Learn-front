// // console.log(new Date()) // показываки время

// const now = new Date() // полная инфа о времени 

// const start = new Date(1000 * 60 * 60 * 24 * 365) // 1000сек * 60мин * 60час * 24день * 365год

// const date = new Date(2011, 0, 1, 12, 30, 10) // 2011 год, 0 месяц, 1 день, 12 час, 30мин, 10сек

// console.log(now.getFullYear()) // показывает только текущий год 
// console.log(now.getMonth()) // показывает только текущий месяц
// console.log(now.getDate()) // показывает только текущий день 
// console.log(now.getHours()) // показывает только текущий чяс 
// console.log(now.getMinutes()) // показывает только текущий минуту  
// console.log(now.getSeconds()) // показывает только текущий секунду 

// now.setFullYear(2055) // с помощю set меняем например год на 2055

// console.log(now)

// console.log(now.toDateString()) // Wed Jul 21 2055
// console.log(now.toTimeString()) // 16:43:40 GMT+0300 (Moscow Standard Time)
// console.log(now.toLocaleDateString()) // 7/21/2055
// console.log(now.toLocaleTimeString()) // 4:43:40 PM

let mode = 'time'

const outpuId = document.getElementById('output')
const fullId = document.getElementById('full')
const dateId = document.getElementById('date')
const timeId = document.getElementById('time')

update()

setInterval(update, 10)

function update(){
    outpuId.textContent = format(mode)
}

function bindMod(name){
    return function(){
        mode = name
        update()
    }
}

fullId.onclick = bindMod('full')
dateId.onclick = bindMod('date')
timeId.onclick = bindMod('time')

// Pure Function
function format(formatMode) {
    const now = new Date()
    switch(formatMode) {
        case 'time':
            return now.toLocaleTimeString() + ':' + now.getMilliseconds()
        case 'date':
            return now.toLocaleDateString()
        case 'full':
            return now.toLocaleTimeString() + ' ' + now.toLocaleDateString()
        default:
            return now.toLocaleTimeString()
    }
}
let mode = 'time'
const outdate = document.getElementById('outdate')
const time = document.getElementById('time')
const date = document.getElementById('date')
const dateTime = document.getElementById('dateTime')
const stopId = document.getElementById('stop')
const continuet = document.getElementById('continue')

let intervalId = setInterval(update,1000)


time.onclick = bind('time')
date.onclick = bind('date')
dateTime.onclick = bind('dateTime') // забываю = постиваить 


stopId.onclick = () => stop()
continuet.onclick = () => start()

function bind(name){
    return function(){
    mode = name
    update()    
    }
}
function stop (){
    clearInterval(intervalId)
}
function start (){
   stop()
   intervalId = setInterval(update,1000)
   update()
}

function update(){
    outdate.textContent = format(mode)
}

function format (modiks) {
    const now = new Date()
    switch(modiks){
        case 'time':
            return now.toLocaleTimeString()
        case 'date':
            return now.toLocaleDateString()
        case 'dateTime':
            return now.toLocaleTimeString() + ' ' + now.toLocaleDateString()
    }
}
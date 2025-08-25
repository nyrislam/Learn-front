let city = ''
let zxc = []
const API_KEY = '35f0235e04251b460f1f95db784432b0' 
const inputId = document.querySelector('#input')
const resultId = document.querySelector('#result')
const buttonId = document.querySelector('#button')

buttonId.onclick = (function(){
    city = inputId.value
    start()
})

async function start() {
    const API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
    try{
        const resp = await fetch(API_URL)
        const data = await resp.json()
        console.log(resp)
        console.log(data)
        zxc = data
        setTimeout(() => {
            render(data)
        },2000)
    }catch (err) {
        resultId.innerHTML = err.message
    }
}
start()
function render(s){
    resultId.innerHTML = toHTML(s)
}
function toHTML(z){
    return`
    <li>${z.name}</li>
    <li>${z.sys.country}</li>
    <li ${((z.main.temp - 273.15).toFixed(1) > 17) ? 'style="color: red;"' : 'style="color: blue;"'}>${(z.main.temp - 273.15).toFixed(1)}°C</li>
    <li>${z.weather[0].description}</li>
    
    
    `
}
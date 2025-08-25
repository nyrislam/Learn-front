// const car = {
//     model: 'Lada',
//     year: 2010
// }

// const json = JSON.stringify(car)    //  првращает из массива в json 
// const parsed = JSON.parse(json)     //  првращает из json в массив
// console.log(json)
// console.log(parsed)

const list = document.querySelector('#list') // Получаем элемент списка из DOM
const filter = document.querySelector('#filter') // Получаем input для фильтрации
let USERS = [] // Здесь будет храниться массив пользователей

// Слушаем ввод в поле filter (input)
filter.addEventListener('input', (event) => {
    const value = event.target.value.toLowerCase() // Получаем введённое значение
    const filteredUsers = USERS.filter((user) => {
        return user.name.toLowerCase().includes(value) // Фильтруем пользователей по имени
    })
    render(filteredUsers) // Показываем отфильтрованных пользователей
})

async function start() {
    list.innerHTML = `Loading...` // Пока идёт загрузка, пишем "Loading..."
    try {
        const resp = await fetch('https://jsonplaceholder.typicode.com/users', {
            method: 'GET', // Отправляем GET-запрос
        })
        console.log(resp) // Выводим ответ сервера в консоль
        const data = await resp.json() // Преобразуем JSON-ответ в JS-объект

        USERS = data // Сохраняем загруженных пользователей в глобальную переменную

        setTimeout(() => {
            render(data) // Рендерим пользователей через 2 секунды (задержка)
        }, 2000)
    } catch (err) {
        list.innerHTML = err.message // Если ошибка — выводим сообщение
    }
}

function render(users = []) { // Функция отображения пользователей
    if (users.length === 0){
        list.innerHTML = `Ops`
    }else{
        const html = users.map(toHtml).join('') // Преобразуем массив в HTML-строку
        list.innerHTML = html // Вставляем HTML в DOM
    }

}

function toHtml(user) { // Преобразуем одного пользователя в HTML
    return `
        <p class="list-group-item">${user.name}</p> 
    ` // Один абзац с именем
}

start() // Запускаем загрузку при старте

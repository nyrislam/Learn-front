console.log('test') // Проверка работы кода

const person = {
    name: 'Nyrik', // строка
    age: 29, // число
    isProger: false, // булевое значение
    lang: ['en', 'ru'], // массив строк
    address: { // вложенный объект
        city: 'kazan', // строка
        street: 'Puskina' // строка
    },
    'complex key': 'complex', // ключ с пробелом (нужны кавычки)
    [1 + 2]: 'complex value', // вычисляемый ключ (получится ключ "3")

    gread() { // обычная функция — создаёт собственный контекст this
        console.log('gread', this) // выводит текущий объект
    },

    arrow: () => console.log('arrow', this), // стрелочная функция — не имеет своего this

    trashInfo() { // плохой стиль: обращение напрямую к переменной person
        console.log('Person name: ', person.name) // использовать this лучше
    },

    info() { // хороший стиль: обращение через this
        console.log(this) // весь объект
        console.log('Person name: ', this.name) // имя через this
    }
}

// Примеры работы с объектом (можно раскомментировать и запустить)
// person.gread() // вызов обычного метода
// person.arrow() // вызов стрелочной функции
// person.info() // вызов info()

// console.log(person.address) // доступ к вложенному объекту
// console.log(person['complex key']) // доступ к ключу с пробелом

// const addressKey = 'address'
// console.log(person[addressKey]) // доступ через переменную

// person.age++ // увеличиваем возраст на 1
// person.lang.push('de') // добавляем язык в массив

// delete person.address // удаление свойства из объекта

// Деструктуризация объекта
// const { age, name: firseName = 'test', lang } = person // извлекаем значения с переименованием

// Перебор объекта через for...in
// for (let key in person) {
//     if (person.hasOwnProperty(key)) { // фильтруем только "свои" ключи
//         console.log(person[key]) // выводим значения
//     }
// }

// Object.keys(person).forEach(key => {
//     console.log(person[key]) // перебор ключей через Object.keys
// })

const logger = {
    keys(withText = false) { // метод с параметром
        if (withText) {
            console.log('a', Object.keys(this)) // с текстом
        } else {
            console.log(Object.keys(this)) // просто ключи
        }
    },

    keysAndValues() { // метод для вывода всех пар ключ-значение
        Object.keys(this).forEach(key => {
            console.log(key, this[key]) // выводим ключ и значение
        })
    },
}

// Методы для вызова с контекстом (this)
// logger.keys.call(person, true) // call: передаём контекст и параметры
// logger.keys.apply(person, [true]) // apply: параметры передаём массивом
// logger.keys.bind(person)(true) // bind: создаём новую функцию с привязанным контекстом

// Классы
class Human {
    static isHuman = true // статическое свойство — принадлежит классу, а не экземпляру

    HumanGreet() { // обычный метод
        console.log('HumanGreet')
    }

    toString() { // переопределение встроенного метода
        console.log('toString')
    }
}

class Person extends Human { // наследуем класс Human
    constructor(names, ages) {
        super() // вызываем конструктор родителя
        this.names = names ?? 'Undefinded names' // если нет значения — ставим по умолчанию
        this.ages = ages ?? 'Undefinded ages' // то же самое
    }

    sayHallo() { // метод экземпляра класса
        console.log('say hello', this.names, this.isHuman) // isHuman не доступен через this (он static)
    }
}

const newPerson1 = new Person('Nyrik', 30) // создаём экземпляр класса
const newPerson2 = new Person('Ilas', 32) // второй экземпляр

newPerson1.sayHallo() // вызов метода
newPerson2.sayHallo() // вызов метода

// newPerson1.HumanGreet() // можно вызвать метод родителя

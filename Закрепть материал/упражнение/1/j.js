const data=[
    {name: 'Писать код', completed: false},
    {name: 'Подтягиватся', completed: false}
]
const task={name: 'Почитать книгу', completed: false}
task.completed=!task.completed
data.push(task)

data.splice(0,1)

console.log(data)
console.log(data.length)
console.log(data[1].name)


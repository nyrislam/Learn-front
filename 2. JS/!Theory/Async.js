// Event loop

// const timeout = setTimeout(() => {
//     console.log('This is async fuctions after 2 sec') // пример асинхроного 
// },2000)

// clearTimeout(timeout)

// setTimeout(() => {
//     console.log('This is async fuctions after 3 sec')
// },3000)
// let count = 0
// setInterval(() => {
//     console.log('tick', ++count)
// },1000)

// function deley(callBack, time = 1000){
//     setTimeout(callBack, time);
// }

// deley(()=>{
//     console.log(';;')// непрвильно есть круче
// },2000)


// Promise // важно вроде 
const deley = ((time = 1000)=>{
    const promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            // resolve([1, 2, 3])
            reject('Error')
        },time) 
    })
    return promise
})

// deley(2500)
//     .then((date)=>{
//         console.log(';;', date)
//         return date.map((x) => x ** 2)
//     })
//     .then((date) => {
//         console.log(date)
//     })
//     .catch((err) => {
//         console.log(err)
//     })
//     .finally(() => {
//         console.log('finally')
//     })

const getData = () => new Promise((resolve) => {
    resolve([1, 2, 3])
})

getData().then(array => console.log(array))

async function asyncExamole(){
    try{
        await deley(3000)
        const data = await getData()
        console.log(data)
    } catch(err){
        console.log(err)
    } finally{
        console.log('finally')
    }

}

asyncExamole()
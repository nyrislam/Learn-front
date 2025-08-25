let arr = [1, 2, 3, 4, 5]

function myReduce(arr, callback, intVal=null){
    let accum = intVal
    for (let i = 0; i < arr.length; i++){
        accum = callback(accum, arr[i], i, arr)
    } 
    return accum
}

const res = myReduce(arr, (accum, val, index, array) => accum + val)

console.log(res)
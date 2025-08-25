let arr = [1, 2, 3, 4]

Array.prototype.myPush = function(arr, ...values){
    for(let i = 0; i < values.length; i++){
        arr[arr.length] = values[i]
    }
    return arr.length
}

Array.prototype.myMap = function(arr, math, num){
    let newArr = []
    for(let i = 0; i < arr.length; i++){
        let newValue
        if (math === '+') newValue = arr[i] + num
        if (math === '-') newValue = arr[i] - num
        if (math === '*') newValue = arr[i] * num
        if (math === '/') newValue = arr[i] / num
        newArr.myPush(newArr, newValue)
    }
    return newArr
}
const res = arr.myMap(arr, '-', 8)
console.log(res)
console.log(arr)


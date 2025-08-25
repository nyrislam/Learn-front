let arr = [1, 2, 3]

Array.prototype.myPop = function(arr){
    return arr.length -= 1
} 

const newArr = arr.myPop(arr)

console.log(newArr)
console.log(arr)
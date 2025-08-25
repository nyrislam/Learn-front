let arr = [1, 2, 3]

Array.prototype.myPush = function(arr, ...el){
    for (let i = 0; i < el.length; i++){
        arr[arr.length] = el[i]
    } return arr
}

const newArr = arr.myPush(arr, 100, 101, 102)

console.log(newArr)
console.log(arr)
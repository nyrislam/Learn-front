let arr = [1, 2, 3, 4]

function myPush(arr, ...val){
    for(let i = 0; i < val.length; i++){
        arr[arr.length] = val[i]
    }
    return arr.length
}

function myFilter(arr, oper, num){
    let newArr = []
    for(let i = 0; i < arr.length; i++){
        let condition = false
        if(oper === 'even') condition = arr[i] % 2 === 0
        if(oper === 'odd') condition = arr[i] % 2 !== 0
        if(oper === '<') condition = arr[i] < num
        if(oper === '>') condition = arr[i] > num

        if(condition){
            myPush(newArr, arr[i])
        }
    }
    return newArr
}

myPush(arr, 5, 6)
const res = myFilter(arr, '>', 4)

console.log(arr)
console.log(res) 

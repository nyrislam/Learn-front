
const arr = ['хуй','найди','ку']

function find(){
    let st = 0
    while(arr[st] !== undefined){
        st += 1
    }
    return st
}

console.log(find(arr))
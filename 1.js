const arr = [7, 6, 1, 4, 0, 2, 3, 5, 8, 5] // линейный поиск

let found = false

for(let i = 0; i < arr.length; i++){
    if(arr[i]===3){
        found = true

    }
}
    if(found === true){
        console.log('found')
    }else{
        console.log('unfound')
    }
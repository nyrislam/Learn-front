const inpId = document.getElementById('inp')
const addId = document.getElementById('add')
const clearId = document.getElementById('clear')
const resultId = document.getElementById('result')
const filter = document.getElementById('filter')

console.log(inpId.value.length)

let note = [
    {name:'inpId.value', copleted:false},
    {name:'inpId.value', copleted:true}
]
const freq = {};

    for (let i = 0; i < note.length; i++) {
    let num = note[i].copleted;
    if (freq[num] === undefined) {
        freq[num] = 1;
    } else {
        freq[num] += 1;
    }
    }

function sex(notes){
    return`
    <li>${notes.name}</li>
    `
}
function rex(ew){
    return`
    <li>${ew}</li>
    `
}

function render(){
    resultId.innerHTML=''
    filter.innerHTML=''
    for(let i = 0; i < note.length; i++){
        resultId.insertAdjacentHTML('beforeend',sex(note[i]))
        filter.insertAdjacentHTML('beforeend',rex(freq))
    }
    inpId.value=''
    console.log(freq);
}
    render()
addId.onclick = function(){
    if(inpId.value.length === 0){
        return
    }
    const newNot = {name:inpId.value, copleted:false}
    note.push(newNot)
    render()
}
clearId.onclick = function(){
    note.length=0
    render()
}

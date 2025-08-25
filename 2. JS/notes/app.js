const inputId = document.getElementById('title')
const createId = document.getElementById('create')
const listId = document.getElementById('list')

// const notes = ['кушать','срать', 'спать']
/* ========== цыкл ==============
function render(){

    // for(let i=0; i<notes.length; i++){
    //     listId.insertAdjacentHTML('beforeend',getNoteTemp(notes[i]))
    // }

    for (let note of notes){
        listId.insertAdjacentHTML('beforeend',getNoteTemp(note))   // более современная
    }

    // listId.insertAdjacentHTML('beforeend',getNoteTemp(notes[0]))
    // listId.insertAdjacentHTML('beforeend',getNoteTemp(notes[1]))
}
render()
*/
// createId.onclick = function(){
//     if (inputId.value.length === 0){ // проверят если нету элементов то нечего не делает иза .length
//         return
//     }
/*listId.innerHTML=`
<li class="list-group-item d-flex justify-content-between align-items-center">
        <span>${inputId.value}</span>
        <span>
        <span class="btn btn-small btn-success">✓</span>
        <span class="btn btn-small btn-danger">×</span>
    </span>
</li>
`*/
    // listId.insertAdjacentHTML('beforeend',getNoteTemp(inputId.value))
    // inputId.value=''
// }
/* 
function getNoteTemp(title){1
return`<li class="list-group-item d-flex justify-content-between align-items-center">
<span>${title}</span>
    <span>
        <span class="btn btn-small btn-success">✓</span>
        <span class="btn btn-small btn-danger">×</span>
    </span>
</li>`
}
*/
const notes = [
    {
    title: 'кушать',
    completed: false
},
    {
    title: 'срать',
    completed: true
}
]
function render(){
    listId.innerHTML=''
    if (notes.length===0){
        listId.innerHTML='<p>No notes<p>'
    }
    /*
    for (let note of notes){
        listId.insertAdjacentHTML('beforeend',getNoteTemp(note))   // более современная
    }
    */
    for(let i=0; i<notes.length; i++){
    listId.insertAdjacentHTML('beforeend',getNoteTemp(notes[i], i))
}
}
render()

createId.onclick = function(){
    if (inputId.value.length === 0){ // проверят если нету элементов то нечего не делает иза .length
        return
    }
    const newNotes = {
    title: inputId.value,
    completed: false     
    }
    notes.push(newNotes)
    render()
    inputId.value=''
}

listId.onclick=function(event){
    if (event.target.dataset.index){
        const index=Number(event.target.dataset.index)
        const type=event.target.dataset.type
        if(type==='toggle'){
            notes[index].completed=!notes[index].completed
        }else if(type==='remove'){
            notes.splice(index,1)
        }
        render()
    }
}

function getNoteTemp(note, index){
console.log(note.completed)
return`<li class="list-group-item d-flex justify-content-between align-items-center">
<span class="${note.completed?'text-decoration-line-through': ''}">${note.title}</span>
    <span>
        <span class="btn btn-small btn-${note.completed?'warning':'success'}"
        data-index="${index}" data-type="toggle">✓</span>
        <span class="btn btn-small btn-danger"
        data-index="${index}" data-type="remove">×</span>
    </span>
</li>`
}
const truePass = document.getElementById('pass')
const sendID = document.getElementById('send')
const resultID = document.getElementById('result')
truePassword = function(trueorfalsePass){
    if (trueorfalsePass === '1234'){
        return resultID.textContent = 'true'
    } else {
        return resultID.textContent = 'false'
    }
}
sendID.onclick = function(){
    truePassword(truePass.value)
}
console.log(pass.value)
/*
sendID.onclick = function(){
    (truePass.value == 1234) ? resultID.textContent = 't' : resultID.textContent = 'f'
}
*/
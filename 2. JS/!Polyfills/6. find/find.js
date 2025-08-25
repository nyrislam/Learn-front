const arr = [
    {name:'Nyrik', budget:4200},
    {name:'Ilas', budget:14100},
    {name:'Zak', budget:300},
    {name:'Aiz', budget:7520}
];

Array.prototype.myFind = function(callback) {
    for(let i = 0; i < this.length; i++) {
        if(callback(this[i], i, this)) {
            return this[i]
        }
    }
    return undefined
}

const found = arr.myFind(item => item.budget > 7000)

console.log(found)

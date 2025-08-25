let arr = [1, 2, 3]

Array.prototype.myForEach = function(array) {
  for (let i = 0; i < array.length; i++) {
    console.log(array[i], i, array)
  }
}


arr.myForEach(arr)


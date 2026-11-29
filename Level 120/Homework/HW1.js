

function analyzeNumbers(name, ...numbers){

    let sum = numbers.reduce((acc, curr) => acc + curr, 0)
    let min = Math.min(...numbers)
    let max = Math.max(...numbers)

    console.log(sum,)
    console.log(min)
    console.log(max)
    console.log(name)
}

analyzeNumbers("jimsher", 500, 23, 52, 69, 9999, 100000, 209999453, 198242,)

let copy = analyzeNumbers("jimsheri", 500, 23, 52, 69, 9999, 100000, 209999453, 198242, 0, 2, 45,)
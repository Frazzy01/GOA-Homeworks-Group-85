const scores = [95, 88, 76, 92, 65, 100, 81]

let [one, two, ...rest] = scores


let lol = [...[one, two], 10, ...rest]

let sum = lol.reduce((acc, curr) => acc + curr, 0)

console.log(sum)
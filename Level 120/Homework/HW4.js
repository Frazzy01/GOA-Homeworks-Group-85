const players = ["Goga", "Nika", "Luka", "Gio", "Saba", "Davit"]

let [g,] = players
let [, n,] = players 
let [, , ...other] = players

let all = [n, ...other, g]
let qwerty = ["New Captain", ...all]

console.log(qwerty)
const character = {
    name: "Shadow",
    level: 10,
    health: 100,
    energy: 80,
    weapons: ["Sword", "Bow", "Dagger"],
    skills: ["Attack", "Defense", "Stealth"],
    country: "Georgia"
}

let {name:n, level:lvl, weapons:wp, ...rest} = character
let [mainWeapon, ...other] = weapons
let weapons = [mainWeapon, ...other, "Magic Staff"]
let [o, t, ...idk] = skills
let skills = [...skills, "Healing"]


let newchar ={
    ...character,
    ...weapons,
    ...skills,
    level: 15,
    health: 150,
    energy: 100,
}

console.log(newchar)
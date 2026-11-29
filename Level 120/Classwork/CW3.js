const employee = {
    name: "Goga",
    age: 22,
    position: "Developer",
    salary: 3000,
    city: "Tbilisi",
    experience: 3
}

let {name : lol, position : kek, ...otherInfo} = employee

console.log(lol, kek)
console.log(otherInfo)

let updatedEmployee = {...otherInfo, department: "IT"}

console.log(updatedEmployee)
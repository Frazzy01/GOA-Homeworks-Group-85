const employee = {
    name: "Giorgi",
    position: "Frontend Developer",
    salary: 3000,
    age: 25,
    skills: ["HTML", "CSS", "JavaScript", "React"],
    city: "Tbilisi"
}

let {name, skills, ...rest} = employee
let [one, two, ...other] = skills

skills = [one, two, ...other, "Node.js", "MongoDB"]


let ficher = {
    ...employee,
    skills,
    salary : 4000,
    isSenior: true,
}
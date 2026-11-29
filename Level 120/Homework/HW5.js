const user = {
    name: "Goga",
    age: 22,
    city: "Tbilisi",
    profession: "Developer",
    experience: 3,
    salary: 2500
}

let {name : n, age : a, ...other} = user

let newUser = {
    n,
    a,
    ...other,
    salary : 3500,
    isEmployed: true
}
class University{
    constructor(name, city, studentsCount, faculties, isPublic,){
        this.name = name
        this.city = city
        this.studentsCount = studentsCount
        this.faculties = faculties
        this.isPublic = isPublic
    }
}

let one = new Student("jimsher", "jimsheridze", 32, 99, true)
let two = new Student("jimsher", "jimsheridze", 33, 98, true)
let third = new Student("Levan", "Beridze", 15, 101, true)

console.log(one)
console.log(two)
console.log(third)
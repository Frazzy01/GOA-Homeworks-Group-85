class Person {
    constructor(name, surname, age) {
        this.name = name
        this.surname = surname
        this.age = age
    }

    introduce() {
        console.log(`${this.name}, ${this.age}`)
    }
}

class Student {
    constructor(grade, subject,) {
        this.grade = grade
        this.subject = subject
    }LibraryItem

    study() {
        console.log(`student study ${this.subject}`)
    }
}

class Teacher extends Person{
    constructor(name, surname, age, subject, salary,) {
        super(name, surname, age)
        this.subject = subject
        this.salary = salary
    }
    
    teach(){
        console.log(`teacher teaching ${this.subject}`)
    }
}

const Students = new Student("Jimsheri", "MATH", 99,)
const Studentss = new Student("tato", "MATH", 999, "math",)
const Teachers = new Teacher("tatooooooo", "beridze", 999, "math", 999,)
const Teacherss = new Teacher("tatooooooo", "beridze", 999, "math", 999,)

console.log(Students)
console.log(Teachers)


Students.study()

Teachers.teach()

Studentss.study()

Teacherss.teach()
class Person {
    #age
    constructor(name, age, city) {
        this.name = name
        this.city = city
        this.#age = age
    }

    get age() {
        return this.#age
    }

    set age(i) {
        if (i < 0) {
            console.log("invalid")
        } else {
            this.#age = i
        }
    }

    introduce() {
        console.log(this.name, this.age, this.city)
    }
}

class student extends Person {
    #age
    #grade
    constructor(name, age, city, university, course) {
        super(name, age, city,)
        this.university = university
        this.course = course
        this.#grade = 0
    }

    get grade() {
        return this.#grade
    }


    set grade(i) {
        if(i >= 0 && i <= 100){
            this.#grade = i
        }
    }

    addGrade(points){
        this.#grade += points
    }

    showStudentInfo(){
        console.log(this.name, this.age, this.city, this.university, this.course)
    }
}

let oneacc = new student("qwerty", 1234, "hero", "WOWWWW", "webdev")
let twoacc = new student("idontknowbl", 213, "DASDAS", "noqwerty", "graphicdev")
let threeacc = new student("idontknowbl", 777, "daaseqw", "LOL", "gamedev")

oneacc.grade = 50
twoacc.grade = 20
threeacc.grade = 70

oneacc.age = 15
twoacc.age = 16
threeacc.age = 18

oneacc.addGrade(54)
twoacc.addGrade(12)
threeacc.addGrade(23)
oneacc.showStudentInfo()
twoacc.showStudentInfo()
threeacc.showStudentInfo()

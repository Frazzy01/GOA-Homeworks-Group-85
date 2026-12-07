class car {
    constructor(brand, model, year, color,) {
        this.Brand = brand
        this.Model = model
        this.Year = year
        this.Color = color
    }

    getInfo() {
        return `${this.brand}, ${this.model}, ${this.year}, ${this.color}`
    }

    changeColor(newColor){
        this.color = newColor
    }

    getAge(){
        return 2026 - this.year
    }

    startEngine(){
        return "Engine start"
    }
}

let one = new car("Nissan", "Skyline GT-R R34", 1999, "silver")

console.log(one.getInfo())
one.changeColor("blue")
console.log(one.getInfo())
console.log(one.getAge())
console.log(one.startEngine())
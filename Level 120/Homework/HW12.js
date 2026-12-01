class Car {
    constructor(brand, model, year, color,){
        this.brand = brand
        this.model = model
        this.year = year
        this.color = color
    }
}

let one = new Car("BMW", "E30", 1982, "red")
let two = new Car("Nissan", "GT-R R34", 1999, "silver")

console.log(one)
console.log(two)
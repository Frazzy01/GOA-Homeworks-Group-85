class Vehicle {
    constructor(brand, model, year){
        this.brand = brand
        this.model = model
        this.year = year
    }

    start() {
        console.log(`${this.brand} is started`)
    }

    stop() {
        console.log(`${this.brand}, is stopped`)
    }
}

class car extends Vehicle{
    constructor(brand, model, year, doors){
        super(brand, model, year)
        this.doors = doors
    }

    drive(){
        console.log(`${this.brand}, is drive`)
    }
}


class Motorcycle extends Vehicle{
    constructor(brand, model, year, engine){
        super(brand, model, year)
        this.engine = engine
    }

    wheelie(){
        console.log(`${this.brand}, is going back`)
    }
}


const myCar = new car("Nissan", "Skyline GT-R R34", 1999, 4)
const myMoto = new Motorcycle("Yamaha", "MT-07", 2021, 689)

console.log(myCar)
console.log(myMoto)


myCar.start()
myCar.drive()
myCar.stop()

myMoto.start()
myMoto.wheelie()
myMoto.stop()
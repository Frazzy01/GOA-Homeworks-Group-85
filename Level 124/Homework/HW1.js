class Airplane {
    #fuel
    #ticketPrice
    constructor(brand, model, productionYear) {
        this.brand = brand
        this.model = model
        this.productionYear = productionYear
        this.#fuel = 500
        this.#ticketPrice = 100
    }

    get fuel() {
        return this.#fuel
    }

    set fuel(i) {
        if (i > 0 && i < 1000) {
            this.#fuel = i
        }
    }

    get ticketPrice() {
        return this.#fuel
    }

    set ticketPrice(i) {
        if (i > 0) {
            this.#ticketPrice = i
        }
    }

    fly(kilometers) {
        if (kilometers > 0) {
            let km = (kilometers / 100) * 40

            if (kilometers >= km) {
                this.#fuel -= km
            }
        }
    }

    calculateFlightCost(passengers) {
        let sum = this.#ticketPrice * passengers
        if (this.productionYear > 10) {
            let minus = sum * 10 / 100
            sum -= minus
        }
    }

    showInfo() {
        console.log(this.brand, this.model, this.productionYear, this.#fuel, this.#ticketPrice)
    }
}

class CargoAirplane extends Airplane {
    #currentCargo
    constructor(cargoCapacity) {
        this.cargoCapacity = cargoCapacity
        this.#currentCargo = 0
    }

    get currentCargo() {
        return currentCargo
    }

    set currentCargo(i) {
        if(this.cargoCapacity < i){
            this.cargoCapacity = i
        }
    }

    loadCargo(weight){
        if(weight < 0){
            console.log("error")
        }
    }
}
class Product {
    #stock
    constructor(name, price, category) {
        this.name = name
        this.price = price
        this.category = category
        this.#stock = 10
    }

    get stock() {
        return this.#stock
    }

    set stock(i) {
        if (i < 0) {
            console.log("invalid")
        } else {
            this.#stock = i
        }
    }

    sell(quantity) {
        if (this.#stock === 0) {
            console.log("We dont have this product")
        } else {
            console.log(this.#stock -= quantity)
        }
    }

    restock(quantity) {
        console.log(this.#stock += quantity)
    }

    showInfo() {
        console.log(this.name, this.price, this.category)
    }
}

class DiscountProduct extends Product {
    constructor(name, price, category, procent) {
        super(name, price, category)
        this.procent = procent
    }

    getFinalPrice() {
        console.log(this.price * this.procent / 100)
    }

    showInfo() {
        console.log(this.name, this.price, this.category, this.procent)
    }
}


let oneacc = new DiscountProduct("qwerty", 20000, "hero", 25)
let twoacc = new DiscountProduct("idontknowbl", 20000, "Nohero", 25)

oneacc.stock = 1000
twoacc.stock = 321313

oneacc.sell(200)
twoacc.sell(150)
oneacc.restock(1)
twoacc.restock(1)
oneacc.showInfo()
twoacc.showInfo()

oneacc.getFinalPrice()
twoacc.getFinalPrice()



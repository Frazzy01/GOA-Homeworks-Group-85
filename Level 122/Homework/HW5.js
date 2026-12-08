class Product {
    constructor(name, price, brand) {
        this.name = name
        this.price = price
        this.brand = brand
    }
    showInfo() {
        return `${ this.name } - ${ this.price } - ${ this.brand }`
    }
    showPrice() {
        return `${ this.name } - ${ this.price }`
    }
}
class Phone extends Product {
    constructor(name, price, brand, storage, camera) {
        super(name, price, brand)
        this.stor = storage
        this.cam = camera
    }
    takePhoto() {
        return 'Cheeeeese'
    }
}
class Laptop extends Product {
    constructor(name, price, brand, ram, processor) {
        super(name, price, brand)
        this.ram = ram
        this.proc = processor
    }
    runProgram() {
        return 'tidin tidin'
    }
}
class Headphones extends Product {
    constructor(name, price, brand, wireless, battery) {
        super(name, price, brand)
        this.wire = wireless
        this.bat = battery
    }
    playMusic() {
        return 'headphone runnin peak music :)'
    }
}
let phone = new Phone('PHONE', 99999999999999999999999, 'NOKIA3000ULTRAPROMAXSAMSUNGGALAXY', '1 INFINITE', 'QWERTY')
let laptop = new Laptop('LAPTOP', 2500, 'LENOVO', '16gb', 'i5')
let headphones = new Headphones('HEADPHONES', 20, 'airpods', true, 'IDK')

console.log(phone)
console.log(phone.showInfo())
console.log(phone.showPrice())
console.log(phone.takePhoto())


console.log(laptop)
console.log(laptop.showInfo())
console.log(laptop.showPrice())
console.log(laptop.runProgram())

console.log(headphones)
console.log(headphones.showInfo())
console.log(headphones.showPrice())
console.log(headphones.playMusic())
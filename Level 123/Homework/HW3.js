class BankAccount {
    #balance
    constructor(owner, accountNumber) {
        this.owner = owner
        this.accountNumber = accountNumber
        this.#balance = 1000
    }

    get balance() {
        return this.#balance
    }
    set balance(i) {
        if (i < 0) {
            console.log("invalid")
        } else {
            this.#balance = i
        }
    }

    deposit(amount) {
        this.#balance += amount
    }

    withdraw(amount) {
        if (amount > this.#balance) {
            console.log("error")
        } else {
            this.#balance -= amount
        }
    }

    showAccountInfo() {
        console.log(this.owner, this.accountNumber, this.#balance)
    }
}

class PremiumAccount extends BankAccount {
    #bonusBalance
    constructor(owner, accountNumber, cashbackPercent) {
        super(owner, accountNumber,)
        this.cashbackPercent = cashbackPercent
        this.#bonusBalance = 0
    }

    get bonusBalance() {
        return this.#bonusBalance
    }

    set bonusBalance(i) {
        if (i < 0) {
            console.log("invalid")
        } else {
            this.#bonusBalance = i
        }
    }


    withdraw(amount) {
        if (amount > this.#bonusBalance) {
            console.log("error")
        } else {
            this.#bonusBalance -= amount
            cashbackPercent = this.amount * 5 / 100
            this.#bonusBalance += cashbackPercent
        }
    }

    useBonus(amount){
        this.#bonusBalance += amount
    }

    showAccountInfo(){
        console.log(this.owner, this.accountNumber, this.cashbackPercent,)
    }

}   

let nopremiumone = new student("qwerty", 1234, "hero", "WOWWWW", "webdev")
let nopremiumtwo = new student("idontknowbl", 213, "DASDAS", "noqwerty", "graphicdev")
let premiumone = new student("idontknowbl", 777, "daaseqw", "LOL", "gamedev")
let premiumtwo = new student("idontknowbl", 777, "daaseqw", "LOL", "gamedev")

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

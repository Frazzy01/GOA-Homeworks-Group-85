class BankAccount {
    #balance
    #transactions
    constructor(owner, accountNumber) {
        this.owner = owner
        this.accountNumber = accountNumber
        this.#balance = 1000
        this.#transactions = []
    }

    get balance() {
        return this.#balance
    }

    get transactions() {
        return this.#transactions
    }

    set balance(i) {
        if (i < 0) {
            console.log("invalid")
        } else {
            this.#balance = i
        }
    }

    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount
            this.#transactions.push(`deposit ${amount}`)
        } else {
            console.log("ERROR")
        }
    }

    withdraw(amount) {
        if (amount <= 0) {
            console.log("error")
        } else if (amount > this.#balance) {
            console.log("error")
        } else if (amount > 500 && this.#balance < 1000) {
            console.log("error")
        } else {
            this.balance -= amount
            this.#transactions.push(`withdraw ${amount}`)
        }
    }

    transfer(otherAccount, amount) {
        if (amount <= 0) {
            console.log("error")
        } else if (amount > this.#balance) {
            console.log("error")
        }else{
            this.#balance -= amount
            this.otherAccount += amount
            this.#transactions.push(`transfer ${amount}`)
        }
    }

    showInfo(){
        console.log(this.owner, this.accountNumber, this.#balance, this.#transactions)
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
            this.cashbackPercent = Math.round(this.amount * 5 / 100)
            this.#bonusBalance += this.cashbackPercent
        }
    }

    useBonus(amount){
        this.#bonusBalance -= amount
    }

    showAccountInfo(){
        console.log(this.owner, this.accountNumber, this.cashbackPercent,)
    }

}   


let nopremiumone = new BankAccount("qwerty", 1234,)
let nopremiumtwo = new BankAccount("idontknowbl", 213,)
let premiumone = new PremiumAccount("idontknowbl", 777, 7)
let premiumtwo = new PremiumAccount("idontknowbl", 777, 10)

nopremiumone.balance = 1000000000000
nopremiumtwo.balance = 1243635734645
premiumone.bonusBalance = 12341245
premiumtwo.bonusBalance = 7356676789

nopremiumone.deposit(500900)
nopremiumtwo.deposit(209999)
premiumone.useBonus(7099098)
premiumtwo.useBonus(709876)

nopremiumone.transfer(20, 0.1)
nopremiumtwo.transfer(3123, 20)
premiumone.transfer(959, 200)
premiumtwo.transfer(1000, 500)


nopremiumone.withdraw(54533222)
nopremiumtwo.withdraw(86765444)
premiumone.withdraw(12312335)
premiumtwo.withdraw(33215133)

nopremiumone.showInfo()
nopremiumtwo.showInfo()
premiumone.showAccountInfo()
premiumtwo.showAccountInfo()




class BankAccount {
    #balance = 1000;

    constructor(owner, accountNumber) {
        this.owner = owner;
        this.accountNumber = accountNumber
    }

    get balance() {
        return this.#balance;
    }

    set balance(value) {
        if (value >= 0) {
            this.#balance = value
        }
    }

    deposit(amount) {
        if (amount > 0) {
            this.balance += amount
        }
    }

    withdraw(amount) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount
            return true
        }
        return false
    }

    showAccountInfo() {
        console.log(`Owner: ${this.owner}, Account: ${this.accountNumber}, Balance: ${this.balance}`)
    }
}

class PremiumAccount extends BankAccount {
    #bonusBalance = 0

    constructor(owner, accountNumber, cashbackPercent) {
        super(owner, accountNumber)
        this.cashbackPercent = cashbackPercent
    }

    get bonusBalance() {
        return this.#bonusBalance
    }

    set bonusBalance(value) {
        if (value >= 0) {
            this.#bonusBalance = value
        }
    }

    withdraw(amount) {
        let isSuccess = amount
        if (isSuccess) {
            let cashback = (amount * this.cashbackPercent) / 100
            this.bonusBalance += cashback
            return true
        }
        return false
    }

    useBonus(amount) {
        if (amount > 0 && amount <= this.bonusBalance) {
            this.bonusBalance -= amount
            return true
        }
        return false
    }

    showAccountInfo() {
        console.log(`Owner: ${this.owner}, Account: ${this.accountNumber}, Balance: ${this.balance}, Bonus Balance: ${this.bonusBalance}`)
    }
}

let acc1 = new BankAccount("Giorgi", "GE3121245634")
let acc2 = new BankAccount("Nino", "GE3122311234")

let premAcc1 = new PremiumAccount("Luka", "GE123131234123432", 5)
let premAcc2 = new PremiumAccount("Mariam", "GE31251451234", 10)

acc1.deposit(500)
acc1.withdraw(300)
acc1.showAccountInfo()

acc2.deposit(200)
acc2.withdraw(1500)
acc2.showAccountInfo()

premAcc1.deposit(1000)
premAcc1.withdraw(400)
premAcc1.useBonus(10)
premAcc1.showAccountInfo()

premAcc2.withdraw(500)
premAcc2.useBonus(30)
premAcc2.showAccountInfo()
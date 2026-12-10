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
        if(i < 0){
            console.log("invalid")
        }else{
            this.#balance = i
        }
    }

    deposit(amount){
        this.#balance += amount
    }

    withdraw(amount){
        if(amount > this.#balance){
            console.log("error")
        }else{
            this.#balance -= amount
        }
    }

    showAccountInfo(){
        console.log(this.owner, this.accountNumber, this.#balance)
    }
}
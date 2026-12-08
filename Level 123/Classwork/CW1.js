class bankAcc{
    #balance
    constructor(name, number,){
        this.name = name
        this.number = number
        this.#balance = 1000
    }

    get balance(){
        if(this.#balance === 0){
            console.log(0)
        }else{
            console.log(`balance ${this.#balance}`)
        }
    }

    set balance(newbalance){
        if(newbalance === 0){
            console.log("Invalid balance!")
        }else{
            this.#balance = newbalance
        }
    }

    deposit(amount){
        if(amount < 0){
            console.log("invalid")
        }else{
            this.#balance += amount
        }
    }

    withdraw(amount){
        if(this.#balance < amount){
            console.log("Not enough money!")
        }else{
            this.#balance -= amount
        }
    }
    
    showAccountInfo(){
        console.log(this.name, this.number, this.#balance)
    }
}

let oneacc = new bankAcc("Levan", 1, 99999999999999999999999999)
let twoacc = new bankAcc("Tato", 2, 99999999999999999999999999)

oneacc.balance = 9999
twoacc.balance = 9999

oneacc.deposit(1)
twoacc.deposit(1)
oneacc.withdraw(1)
twoacc.withdraw(1)
oneacc.showAccountInfo()
twoacc.showAccountInfo()



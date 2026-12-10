class Character {
    #health
    #energy
    constructor(name, level,) {
        this.name = name
        this.level = level
        this.#health = 100
        this.#energy = 100
    }

    get health() {
        return this.#health
    }

    set health(i) {
        this.#health = i
    }

    get energy() {
        return this.#energy
    }

    set energy(i) {
        this.#energy = i
    }

    takeDamage(damage) {
        if (damage > 0) {
            this.#health -= damage
        } else if (this.#health = 0) {
            console.log("Character defeated!")
        }
    }

    heal(amount) {
        if (amount > 0 && amount > 99) {
            this.#health -= amount
        } else if (this.#health = 100) {
            console.log("LIMIT")
        }
    }

    rest() {
        this.#energy += 30
        if (this.#energy === 100) {
            console.log("LIMIT")
        }
    }

    showStats() {
        console.log(this.name, this.level,)
    }
}

class Warrior extends Character {
    #coins
    constructor(weapon, attackPower, name, level,) {
        super(name, level,)
        this.weapon = weapon
        this.attackPower = attackPower
        this.#coins = 0
    }

    get coins() {
        return this.#coins
    }

    set coins(i) {
        this.coins = i
    }

    attack(enemy) {
        if (enemy >= 20) {
            coins += 10
        }
    }

    buyPotion(price) {
        if (this.coins >= this.price) {
            this.coins -= this.price
            this.health += 30
        } else if (this.health === 100) {

        }
    }
    
    showWarriorInfo(){
        console.log(name, level, weapon, attackPower)
    }
}
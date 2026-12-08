class Character{
    constructor(name, health, level){
        this.name = name
        this.health = health
        this.level = level
    }

    introduce(){
        console.log(`${this.name}, ${this.level}`)
    }

    showHealth(){
        console.log(`${this.health}`)
    }
}

class Warrior extends Character{
    constructor(name, health, level, weapon){
        super(name, health, level)
        this.weapon = weapon
    }

    attack(){
        console.log(`you attacking a opponent with ${this.weapon}`)
    }
}

class Mage extends Character{
    constructor(name, health, level, magicType){
        super(name, health, level)
        this.magicType = magicType
    }

    castSpell(){
        console.log(`you attacking a opponent with ${this.magicType}`)
    }
}

class Archer extends Character{
    constructor(name, health, level, arrowCount){
        super(name, health, level)
        this.arrowCount = arrowCount
    }

    shoot(){
        console.log(`you attacking a opponent with arrow`)
    }
}

const K0MBLE = new Warrior("Tato", 100, 1, "sword")
const Frazzy = new Mage("Levan", 100, 999, "fireball")


console.log(K0MBLE)
console.log(Frazzy)


K0MBLE.introduce()
K0MBLE.attack()

Frazzy.introduce()
Frazzy.castSpell()
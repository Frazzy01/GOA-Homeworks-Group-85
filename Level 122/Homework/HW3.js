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
    constructor(weapon){
        this.weapon = weapon
    }

    attack(){
        console.log(`you attacking a opponent with ${this.weapon}`)
    }
}

class Mage extends Character{
    constructor(magicType){
        this.magicType = magicType
    }

    castSpell(){
        console.log(`you attacking a opponent with ${this.magicType}`)
    }
}

class Archer extends Character{
    constructor(arrowCount){
        this.arrowCount = arrowCount
    }

    shoot(){
        console.log(`you attacking a opponent with arrow`)
    }
}

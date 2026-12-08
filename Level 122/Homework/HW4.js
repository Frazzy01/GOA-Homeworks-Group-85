class LibraryItem{
    constructor(title, author, year,){
        this.title = title
        this.author = author
        this.year = year
    }


    showInfo(){
        console.log(this.title, this.author, this.year,)
    }

    getAge(){
        return 2026 - this.year
    }
}

class Book extends LibraryItem{
    constructor(title, author, year, pages, genre,){
        super(title, author, year)
        this.pages = pages
        this.genre = genre
    }

    read(){
        console.log("book is reading")
    }
}

class Magazine extends LibraryItem{
    constructor(title, author, year, issueNumber, month){
        super(title, author, year)
        this.issueNumber = issueNumber
        this.month = month
    }

    open(){
        console.log("magazine open")
    }
}


const firstb = new Book("SPIDERMAN", "STAN LEE", 2019, 56789, "hero")
const secondb = new Book("SPIDERMAN PART 2", "STAN LEE", 2022, 56789, "hero")
const firstM = new Magazine("QWERTY", "QWERTY", 1999, 56789, "december")
const secondM = new Magazine("QWERTYUI", "QWERTYUI", 1999, 56789, "december")

console.log(firstb)
console.log(secondb)
console.log(firstM)
console.log(secondM)



firstb.showInfo()
secondb.showInfo()
firstM.showInfo()
secondM.showInfo()

firstb.getAge()
secondb.getAge()
firstM.getAge()
secondM.getAge()

firstb.read()
secondb.read()
firstM.open()
secondM.open()

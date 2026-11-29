
function createCart(name, ...products){
    return ({
        name : name,
        products : products
    })  
}


let kek = createCart("jimsheri", "goal", "oriented", "academy", "🙂")
let lol = ["jimsheri", "bro", "idk", "what", "write"]

let product = [...kek.product, ...lol]


let newproducts = createCart("jimsheri", ...product)

console.log(newproducts)
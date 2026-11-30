const phone = {
    brand: "Samsung",
    model: "S24",
    price: 2500,
    color: "Black",
    storage: 256,
    battery: 95
}

let {brand: br, model : mdl, ...rest} = phone

let copy = {br, mdl, ...rest, price: 2200, color: "white", isAvailable: true}

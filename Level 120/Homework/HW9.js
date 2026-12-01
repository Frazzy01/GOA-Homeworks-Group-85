const order = {
    orderId: 101,
    customer: "Goga",
    products: ["Laptop", "Mouse", "Keyboard", "Monitor"],
    prices: [2500, 50, 120, 700],
    city: "Tbilisi",
    status: "Pending"
}

let {orderId : id, products : pro, prices : pr, ...rest} = order
let [one, two, ...other] = pro
let products = [one, two, ...other, "Headphones"]
let [ones, twos, ...otherr] = pr
let prices = [ones, twos, ...otherr, 200]

let orderupdated = {
    products,
    prices,
    status: "Completed",
    ...rest
}

let sum = prices.reduce((acc, curr) => acc + curr, 0)

console.log(orderupdated)
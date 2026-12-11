let products = await fetch("https://fakestoreapi.com/products")

let prods = await products.json()

let womenPros = prods.filter((p)=>p.price<10 && p.category=="women's clothing" && p.rating.rate>4)
console.log(womenPros)
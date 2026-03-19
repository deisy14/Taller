function valorInventario(productos){
    let total=0;

    productos.forEach(p=>{
        total += p.precio*p.stock;
    });
    return total;
}
console.log(valorInventario([
    {Nombre:"Mouse",precio:45000, stock:5},
    {Nombre:"Audifonos",precio:150000, stock:2}
]));
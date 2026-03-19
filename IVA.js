function calcularIVA(precios) {
    return precios.map(p => p * 1.19);
}


console.log(calcularIVA([4500,690,10]));
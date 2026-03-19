function verificarFila(fila) {
    let numeros = [];

    let valido = true;

    fila.forEach(num => {
        if (numeros.includes(num)) {
            valido = false;
        } else {
            numeros.push(num);
        }
    });

    return valido;
}

console.log(verificarFila([1,3,4,6,,8,9,5,2,7])); 
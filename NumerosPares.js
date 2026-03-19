function contarPares(matriz) {
    let contador = 0;

    matriz.forEach(fila => {
        fila.forEach(numero => {
            if (numero % 2 === 0) {
                contador++;
            }
        });
    });

    return contador;
}
let matriz = [
    [1, 20, 34],
    [46, 55, 69],
    [17, 108, 90]
];

console.log(contarPares(matriz)); 
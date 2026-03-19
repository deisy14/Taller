function sumarMatriz(matriz){
    let suma=0;
    for (let i=0;i<matriz.length; i++){
        for (let j=0; j<matriz[i].length; j++){
            suma+=matriz[i][j];
        }
    }
    return suma;
}
console.log(sumarMatriz([
    [3,8,1],
    [2,6,7],
    [4,5,9]
]));
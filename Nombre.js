function nombresMayusculas(arreglo) {
    return arreglo.map(persona => {
        return {
            nombre: persona.nombre.toUpperCase()
        };
    });
}
let datos = [
    {nombre: "haalan"},
    {nombre: "viviana"},
    {nombre: "leidy"}
];

let resultado = nombresMayusculas(datos);

console.log(resultado);
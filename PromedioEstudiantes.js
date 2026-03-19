function promedioEstudiantes(estudiantes) {
    let resultados = [];

    estudiantes.forEach(e => {
        let suma = 0;

        e.notas.forEach(nota => {
            suma += nota;
        });

        let promedio = suma / e.notas.length;

        console.log(`${e.nombre} - ${promedio.toFixed(2)}`);

        resultados.push({
            nombre: e.nombre,
            promedio: Number(promedio.toFixed(2))
        });
    });

    return resultados;
}

let estudiantes = [
    {nombre:"Ariana", notas:[4,5,5]},
    {nombre:"Duvan", notas:[3,2,1]}
];

let resultado = promedioEstudiantes(estudiantes);
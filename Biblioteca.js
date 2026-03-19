function totalPaginas(biblioteca) {
    let total = 0;

    biblioteca.libros.forEach(libro => {
        total += libro.paginas;
    });

    return total;
}
let biblioteca = {
    nombre: "Biblioteca",
    libros: [
        { titulo: "Caperucita Roja", paginas: 58 },
        { titulo: "La Pequeña Mancha", paginas: 25 }
    ]
};

console.log(totalPaginas(biblioteca)); 
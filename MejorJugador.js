function mejorJugador(jugadores) {
    let mejor = "";
    let mayorPuntaje = 0;

    jugadores.forEach(jugador => {
        let total = 0;

        // Sumar los puntos
        jugador.puntos.forEach(p => {
            total += p;
        });

        // Comparar con el mayor
        if (total > mayorPuntaje) {
            mayorPuntaje = total;
            mejor = jugador.nombre;
        }
    });

    console.log("Mejor jugador:", mejor, "-", mayorPuntaje, "puntos");
}
let jugadores = [
    {nombre:"Pablo", puntos:[50,120,250]},
    {nombre:"Maria", puntos:[70,100,500]}
];

mejorJugador(jugadores);
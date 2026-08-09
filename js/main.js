let peliculas = [
    "Avengers: Endgame",
    "Titanic",
    "Toy Story",
    "El Rey León",
    "Jurassic Park"
];

console.log("Catálogo inicial:");
console.log(peliculas);

peliculas.push("Avatar");

peliculas.unshift("Interestelar");

console.log("Después de agregar películas:");
console.log(peliculas);

let peliculaEliminada = peliculas.pop();

console.log("Se ha eliminado la película: " + peliculaEliminada);

let peliculaBuscada = prompt("Ingrese el nombre de una película para buscar:");

if (peliculas.includes(peliculaBuscada)) {
    let posicion = peliculas.indexOf(peliculaBuscada);

    console.log("La película " + peliculaBuscada + " Se encuentra en la posicion " + posicion);
} else {
    console.log("La película " + peliculaBuscada + " no se encuentra en el catálogo.");
}
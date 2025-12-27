let listaDeTareas = [];

let continuar = true;

while (continuar) {
    let tarea = prompt("Ingresa una nueva tarea:");

    if (tarea !== null && tarea !== "") {
        listaDeTareas.push(tarea);
    } else {
        console.log("No se agregó ninguna tarea");
    }

    continuar = confirm("¿Deseas agregar otra tarea?");
}

console.log("--- Lista de Tareas Pendientes ---");

for (let i = 0; i < listaDeTareas.length; i++) {
    console.log(`${i + 1}. ${listaDeTareas[i]}`);
}

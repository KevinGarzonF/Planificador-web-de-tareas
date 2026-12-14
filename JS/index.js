// CONSTANTES
const formulario = document.querySelector("#formulario-tarea");
const inputNombreTarea = document.querySelector("#campoTitulo");
const inputDescripcionTarea = document.querySelector("#campoDescripcion");
const inputFechaTarea = document.querySelector("#campoFecha");
const contenedorTareas = document.querySelector("#contenedorTareas");
const alertaError = document.querySelector("#alertaError");

// TASKMANAGER
const taskManager = new TaskManager();

function validarCampoFormulario(dato) {
  return dato.trim() !== "";
}
function mostrarError(mensaje) {
  alertaError.textContent = mensaje;
  alertaError.classList.remove("d-none");
}
function ocultarError() {
  alertaError.classList.add("d-none");
  alertaError.textContent = "";
}

// FORMULARIO
formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const nombre = inputNombreTarea.value;
    const descripcion = inputDescripcionTarea.value;
    const fecha = inputFechaTarea.value;

    if (!validarCampoFormulario(nombre)) {
        mostrarError('¡Ups! El campo "Título" es obligatorio.');
        return;
    }
    if (!validarCampoFormulario(fecha)) {
        mostrarError('¡Ups! El campo "Fecha" es obligatorio.');
        return;
    }

    ocultarError();
  
    taskManager.addTask(nombre, descripcion, fecha);
    console.log('Tareas en TaskManager:', taskManager.tasks);

    taskManager.save();
    taskManager.render();

    formulario.reset();
});

contenedorTareas.addEventListener("click", function (event) {
  

  if (event.target.classList.contains('done-button')) {
    const parentTask = event.target.parentElement;
    const taskId = Number(parentTask.dataset.taskId); 
    const task = taskManager.getTaskById(taskId);    
    
    if (task) {
      task.status = 'DONE'; 
      taskManager.save(); 
      taskManager.render(); 
    }
    return;
  }

  
  if (event.target.classList.contains("delete-button")) {
    const parentTask = event.target.parentElement;
    const taskId = Number(parentTask.dataset.taskId);
    taskManager.deleteTask(taskId);
    taskManager.save();
    taskManager.render();
    return;
  }
});

// Bloquear fechas anteriores a hoy
const hoy = new Date();
hoy.setMinutes(hoy.getMinutes() - hoy.getTimezoneOffset());
inputFechaTarea.min = hoy.toISOString().split("T")[0];


// filtro

const buscador = document.querySelector('#buscadorTareas');
const botonesFiltro = document.querySelectorAll('.filtro-btn');

let textoBusqueda = '';
let filtroEstado = 'todas';


function aplicarFiltros() {

    let tareasFiltradas = taskManager.tasks;


    if (textoBusqueda !== '') {
        tareasFiltradas = tareasFiltradas.filter(task => 
            task.name.toLowerCase().includes(textoBusqueda.toLowerCase())
        );
    }


    if (filtroEstado !== 'todas') {
        tareasFiltradas = tareasFiltradas.filter(task => 
            task.status === filtroEstado
        );
    }

   
    taskManager.render(tareasFiltradas);
}


buscador.addEventListener('input', (event) => {
    textoBusqueda = event.target.value;
    aplicarFiltros();
});


botonesFiltro.forEach(boton => {
    boton.addEventListener('click', (event) => {
        
        botonesFiltro.forEach(b => b.classList.remove('active'));
    
        event.target.classList.add('active');
        
        
        filtroEstado = event.target.dataset.filtro;
        aplicarFiltros();
    });
});


taskManager.load();
taskManager.render();
class TaskManager {
  constructor(currentId = 0) {
    this.tasks = [];
    this.currentId = currentId;
    // ❌ Quitamos la carga de localStorage del constructor
  }

  addTask(name, description, dueDate, status = 'PORHACER') {
    this.currentId++;
    this.tasks.push({
      id: this.currentId,
      name: name,
      description: description,
      dueDate: dueDate,
      status: 'PORHACER' 
    });
  }

  deleteTask(taskId) {
    const newTasks = [];
    for (let task of this.tasks) {
      if (task.id !== taskId) {
        newTasks.push(task);
      }
    }
    this.tasks = newTasks;
  }

  // ✅ NUEVO SAVE (como pide la Tarea 8)
  save() {
    const tasksJson = JSON.stringify(this.tasks);
    localStorage.setItem('tasks', tasksJson);

    const currentId = String(this.currentId);
    localStorage.setItem('currentId', currentId);
  }

  createTaskHtml(id, name, description, dueDate, status) {
    return `
      <div class="col-md-6 mb-3">
        <div class="tarjeta-tarea-limpia" data-task-id="${id}">
          <h6 class="fw-bold mb-2">${name}</h6>
          
          <span class="${status === 'DONE' ? 'etiqueta-estado-completada' : 'etiqueta-estado'}">
            ${status === 'DONE' ? 'Hecha' : 'Pendiente'}
          </span>
          
          <p class="texto-fecha mt-2 mb-0">${dueDate}</p>
          
          <button class="done-button btn btn-success btn-sm mt-2 ms-2">Mark As Done</button>
          <button class="delete-button btn btn-danger btn-sm mt-2">Eliminar</button>
        </div>
      </div>
    `;
  }

  render() {
    const contenedor = document.querySelector('#contenedorTareas');
    contenedor.innerHTML = ''; 
    
    for (let task of this.tasks) {
      const taskHtml = this.createTaskHtml(task.id, task.name, task.description, task.dueDate, task.status);
      contenedor.innerHTML += taskHtml;
    }
  }

  getTaskById(taskId) {
    let foundTask;
    for (let task of this.tasks) {
      if (task.id === taskId) {
        foundTask = task;
      }
    }
    return foundTask;
  }

  
  load() {
    const tasksJson = localStorage.getItem('tasks');
    if (tasksJson) {
      const parsed = JSON.parse(tasksJson);
      
      // Si por alguna razón hay un objeto viejo, extraemos el array
      if (Array.isArray(parsed)) {
        this.tasks = parsed;
      } else if (parsed.tasks) {
        this.tasks = parsed.tasks;
      } else {
        this.tasks = []; // Si hay basura, lo dejamos vacío
      }
    } else {
      this.tasks = []; // Si no hay nada, arranca vacío
    }

    const currentId = localStorage.getItem('currentId');
    if (currentId) {
      this.currentId = Number(currentId);
    }
  }
}

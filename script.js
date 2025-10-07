// Referencias a elementos
const dateNumber = document.getElementById('dateNumber');
const dateText = document.getElementById('dateText');
const dateMonth = document.getElementById('dateMonth');
const dateYear = document.getElementById('dateYear');
const tasksContainer = document.getElementById('tasksContainer');
const taskForm = document.getElementById('taskForm');
const orderButton = document.getElementById('orderButton');
const taskInput = document.getElementById('taskInput');

// Mostrar fecha actual
function setDate() {
  const date = new Date();
  dateNumber.textContent = date.toLocaleString('es', { day: 'numeric' });
  dateText.textContent = date.toLocaleString('es', { weekday: 'long' });
  dateMonth.textContent = date.toLocaleString('es', { month: 'short' });
  dateYear.textContent = date.toLocaleString('es', { year: 'numeric' });
}
setDate();

// Agregar tarea
taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const value = taskInput.value.trim();
  if (!value) return;

  const task = document.createElement('div');
  task.classList.add('task', 'roundBorder');
  task.textContent = value;
  task.addEventListener('click', () => {
    task.classList.toggle('done');
  });

  tasksContainer.prepend(task);
  taskInput.value = '';
});

// Ordenar tareas
orderButton.addEventListener('click', () => {
  const done = [];
  const toDo = [];
  tasksContainer.childNodes.forEach(el => {
    if (el.classList.contains('done')) {
      done.push(el);
    } else {
      toDo.push(el);
    }
  });

  tasksContainer.innerHTML = '';
  [...toDo, ...done].forEach(el => tasksContainer.appendChild(el));
});


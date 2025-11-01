const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

addBtn.addEventListener('click', () => {
  const task = input.value.trim();
  if (task === '') return;

  // Create li
  const li = document.createElement('li');
  const taskText = document.createElement('span');
  taskText.textContent = task;

  // Edit button
  const editBtn = document.createElement('button');
  editBtn.textContent = 'Edit';
  editBtn.classList.add('edit-btn');
  editBtn.addEventListener('click', () => {
    const newTask = prompt('Edit your task:', taskText.textContent);
    if (newTask !== null && newTask.trim() !== '') {
      taskText.textContent = newTask;
    }
  });

  // Delete button
  const delBtn = document.createElement('button');
  delBtn.textContent = 'Delete';
  delBtn.classList.add('delete-btn');
  delBtn.addEventListener('click', () => {
    li.remove();
  });

  // Double click toggle complete
  taskText.addEventListener('dblclick', () => {
    taskText.classList.toggle('completed');
  });

  li.appendChild(taskText);
  li.appendChild(editBtn);
  li.appendChild(delBtn);
  todoList.appendChild(li);

  input.value = ''; // clear input field
});

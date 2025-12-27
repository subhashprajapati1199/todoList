
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});




const addButton = document.getElementById('add-button');
const taskList = document.getElementById('task-list');



document.addEventListener('DOMContentLoaded', renderTasks);

const addTask = () => {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || []; // get existing tasks or empty array
    let inputVal = document.getElementById('task-input');
    if (inputVal.value.trim() === '') { // check for empty input
        alert('Please enter a task');
        return;
    }

    tasks.push(inputVal.value.trim());  // add new task in array
    localStorage.setItem('tasks', JSON.stringify(tasks)); // save updated array to localStorage
    inputVal.value = '';  // clear input field // re-render tasks
    // console.log(tasks); // check array
    renderTasks();
}



function renderTasks() {
    const taskList = document.getElementById('task-list');
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    taskList.innerHTML = ''; // clear existing tasks

    if (tasks.length === 0) {
        taskList.innerHTML = '<li>No tasks added yet</li>';
        return;
    }

    // Current page check
    const currentPage = window.location.pathname.split("/").pop();
    const showEditButton = currentPage === "index.html"; // only show on add task page

    tasks.forEach((task, index) => {
        const li = document.createElement('li');

         const completeBtn = document.createElement('input');
        completeBtn.type = 'checkbox';
        completeBtn.classList.add('complete-btn');

        completeBtn.addEventListener('change',()=>{
            if(completeBtn.checked){
                li.style.textDecoration = "line-through";
                 deleteButton.addEventListener('click', () => deleteTask(index));
            }
            else{
                li.style.textDecoration = "none";
            }

        });

        li.appendChild(completeBtn);

        // Task text
        const span = document.createElement('span');
        span.textContent = task;
        li.appendChild(span);

        // Buttons container
        const div = document.createElement('div');
        div.classList.add('task-buttons');

        // Edit button (only if showEditButton = true)
        if (showEditButton) {
            const editButton = document.createElement('button');
            editButton.classList.add('edit-btn');
            editButton.textContent = 'Edit';
            editButton.addEventListener('click', () => editTask(index));
            div.appendChild(editButton);
        }

        // Delete button (always)
        const deleteButton = document.createElement('button');
        deleteButton.classList.add('delete-btn');
        deleteButton.textContent = 'Delete';
       
        div.appendChild(deleteButton);

        li.appendChild(div);
        taskList.appendChild(li);
    });
}



const editTask = (index) => {

   const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
   const input = document.getElementById('task-input');
   input.value = tasks[index]; // populate input field with task to be edited
   console.log(input.value);

    tasks.splice(index, 1); // remove the task being edited
    localStorage.setItem('tasks', JSON.stringify(tasks)); // update localStorage
    renderTasks(); // re-render tasks
}


const deleteTask = (index) => {
const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
tasks.splice(index, 1); // remove task at index
localStorage.setItem('tasks', JSON.stringify(tasks)); // update localStorage
renderTasks();// re-render tasks

}

const completeTask = (index) => {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    console.log("Completed task:", tasks[index]);

}


addButton.addEventListener('click', addTask); // add task on button click




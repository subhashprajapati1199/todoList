document.addEventListener('DOMContentLoaded', () => {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    
    document.getElementById('total-tasks').textContent = tasks.length;

    // Optional: completed tasks (if you implement completed flag)
    const completedTasks = tasks.filter(task => task.completed).length || 0;
    document.getElementById('completed-tasks').textContent = completedTasks;
});
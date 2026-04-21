const UI = {
    renderTasks(tasks) {
        const list = document.getElementById('taskList');

        list.innerHTML = tasks.map(task => `
            <li class="task-item ${task.completed ? 'completed' : ''}" 
                draggable="true"
                data-id="${task.id}">

                <input type="checkbox" 
                    ${task.completed ? 'checked' : ''}
                    onchange="taskManager.toggleTask(${task.id})">

                <span ondblclick="taskManager.editTask(${task.id}, this)">
                    ${task.text}
                </span>

                <button onclick="taskManager.deleteTask(${task.id})">
                    Delete
                </button>
            </li>
        `).join('');

        this.enableDrag();
    },

    updateStats(tasks) {
        document.getElementById('totalTasks').textContent = tasks.length;
        document.getElementById('completedTasks').textContent =
            tasks.filter(t => t.completed).length;
        document.getElementById('activeTasks').textContent =
            tasks.filter(t => !t.completed).length;
    },

    enableDrag() {
        const items = document.querySelectorAll('.task-item');

        items.forEach(item => {
            item.addEventListener('dragstart', () => {
                item.classList.add('dragging');
            });

            item.addEventListener('dragend', () => {
                item.classList.remove('dragging');
            });
        });

        const list = document.getElementById('taskList');

        list.addEventListener('dragover', e => {
            e.preventDefault();

            const dragging = document.querySelector('.dragging');
            const afterElement = [...list.querySelectorAll('.task-item:not(.dragging)')]
                .find(el => e.clientY <= el.offsetTop + el.offsetHeight / 2);

            if (afterElement == null) {
                list.appendChild(dragging);
            } else {
                list.insertBefore(dragging, afterElement);
            }
        });
    }
};
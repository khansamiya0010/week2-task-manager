class TaskManager {
    constructor() {
        this.tasks = Storage.getTasks();
        this.filter = 'all';

        this.init();
    }

    init() {
        this.render();
        this.addEvents();
    }

    addEvents() {
        document.getElementById('taskForm').addEventListener('submit', (e) => {
            e.preventDefault();

            const input = document.getElementById('taskInput');

            if (!input.value.trim()) return;

            this.addTask(input.value);
            input.value = '';
        });

        document.querySelectorAll('.filters button').forEach(btn => {
            btn.addEventListener('click', () => {
                this.filter = btn.dataset.filter;
                this.render();
            });
        });

        document.getElementById('toggleTheme').addEventListener('click', () => {
            document.body.classList.toggle('dark');
        });
    }

    addTask(text) {
        const task = {
            id: Utils.generateId(),
            text,
            completed: false
        };

        this.tasks.push(task);
        this.update();
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.update();
    }

    toggleTask(id) {
        this.tasks = this.tasks.map(t =>
            t.id === id ? { ...t, completed: !t.completed } : t
        );
        this.update();
    }

    // 🔥 EDIT FEATURE
    editTask(id, element) {
        const newText = prompt("Edit task:", element.innerText);

        if (newText === null || !newText.trim()) return;

        this.tasks = this.tasks.map(t =>
            t.id === id ? { ...t, text: newText } : t
        );

        this.update();
    }

    getFilteredTasks() {
        if (this.filter === 'active') {
            return this.tasks.filter(t => !t.completed);
        }
        if (this.filter === 'completed') {
            return this.tasks.filter(t => t.completed);
        }
        return this.tasks;
    }

    update() {
        Storage.saveTasks(this.tasks);
        this.render();
    }

    render() {
        const filtered = this.getFilteredTasks();
        UI.renderTasks(filtered);
        UI.updateStats(this.tasks);
    }
}

const taskManager = new TaskManager();
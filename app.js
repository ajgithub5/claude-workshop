class TaskManager {
    constructor() {
        this.tasks = [];
        this.taskInput = document.getElementById('taskInput');
        this.addBtn = document.getElementById('addBtn');
        this.taskList = document.getElementById('taskList');
        this.taskCount = document.getElementById('taskCount');
        this.apiBaseUrl = 'http://localhost:8000';
        this.isLoading = false;

        this.init();
    }

    async init() {
        await this.loadTasks();
        this.render();
        this.attachEventListeners();
    }

    attachEventListeners() {
        this.addBtn.addEventListener('click', () => this.addTask());
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTask();
            }
        });
    }

    async addTask() {
        const title = this.taskInput.value.trim();

        if (!title) {
            this.taskInput.focus();
            return;
        }

        try {
            this.isLoading = true;
            const response = await fetch(`${this.apiBaseUrl}/tasks`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, description: '' })
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.detail || 'Failed to create task');
            }

            const task = await response.json();
            this.tasks.push(task);
            this.taskInput.value = '';
            this.taskInput.focus();
            this.render();
        } catch (error) {
            console.error('Error adding task:', error);
            alert('Failed to add task: ' + error.message);
        } finally {
            this.isLoading = false;
        }
    }

    async removeTask(id) {
        try {
            this.isLoading = true;
            const response = await fetch(`${this.apiBaseUrl}/tasks/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Failed to delete task');
            }

            this.tasks = this.tasks.filter(task => task.id !== id);
            this.render();
        } catch (error) {
            console.error('Error deleting task:', error);
            alert('Failed to delete task: ' + error.message);
        } finally {
            this.isLoading = false;
        }
    }

    async toggleComplete(id) {
        const task = this.tasks.find(task => task.id === id);
        if (!task) return;

        try {
            this.isLoading = true;
            const response = await fetch(`${this.apiBaseUrl}/tasks/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ completed: !task.completed })
            });

            if (!response.ok) {
                throw new Error('Failed to update task');
            }

            const updatedTask = await response.json();
            const index = this.tasks.findIndex(t => t.id === id);
            if (index !== -1) {
                this.tasks[index] = updatedTask;
            }
            this.render();
        } catch (error) {
            console.error('Error updating task:', error);
            alert('Failed to update task: ' + error.message);
        } finally {
            this.isLoading = false;
        }
    }

    render() {
        this.taskList.innerHTML = '';

        if (this.tasks.length === 0) {
            this.taskList.innerHTML = '<p class="empty-state">No tasks yet. Add one to get started!</p>';
            this.taskCount.textContent = '0 tasks';
            return;
        }

        this.tasks.forEach(task => {
            const taskItem = document.createElement('div');
            taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'task-checkbox';
            checkbox.checked = task.completed;
            checkbox.disabled = this.isLoading;
            checkbox.addEventListener('change', () => this.toggleComplete(task.id));

            const taskText = document.createElement('span');
            taskText.className = 'task-text';
            taskText.textContent = task.title;

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = 'Delete';
            deleteBtn.disabled = this.isLoading;
            deleteBtn.addEventListener('click', () => this.removeTask(task.id));

            taskItem.appendChild(checkbox);
            taskItem.appendChild(taskText);
            taskItem.appendChild(deleteBtn);

            this.taskList.appendChild(taskItem);
        });

        const completedCount = this.tasks.filter(t => t.completed).length;
        const taskWord = this.tasks.length === 1 ? 'task' : 'tasks';
        this.taskCount.textContent = `${this.tasks.length} ${taskWord} (${completedCount} completed)`;
    }

    async loadTasks() {
        try {
            const response = await fetch(`${this.apiBaseUrl}/tasks`);

            if (!response.ok) {
                throw new Error('Failed to fetch tasks');
            }

            this.tasks = await response.json();
        } catch (error) {
            console.error('Error loading tasks:', error);
            this.taskList.innerHTML = `<p class="empty-state">⚠️ Unable to connect to API. Make sure the server is running on http://localhost:8000</p>`;
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new TaskManager();
});

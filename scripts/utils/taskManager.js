export class TaskManager {
  constructor() {
    this.tasks = this.loadTasks();
  }

  loadTasks() {
    const saved = localStorage.getItem('taskflow_tasks');
    return saved ? JSON.parse(saved) : [];
  }

  saveTasks() {
    localStorage.setItem('taskflow_tasks', JSON.stringify(this.tasks));
  }

  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  addTask(task) {
    const newTask = {
      id: this.generateId(),
      ...task
    };
    
    this.tasks.unshift(newTask);
    this.saveTasks();
    return newTask;
  }

  getAllTasks() {
    return [...this.tasks];
  }

  getFilteredTasks(filter) {
    switch (filter) {
      case 'completed':
        return this.tasks.filter(task => task.completed);
      case 'pending':
        return this.tasks.filter(task => !task.completed);
      case 'high':
        return this.tasks.filter(task => task.priority === 'high');
      default:
        return this.tasks;
    }
  }

  getTask(id) {
    return this.tasks.find(task => task.id === id);
  }

  updateTask(id, updates) {
    const index = this.tasks.findIndex(task => task.id === id);
    if (index !== -1) {
      this.tasks[index] = { ...this.tasks[index], ...updates };
      this.saveTasks();
      return this.tasks[index];
    }
    return null;
  }

  toggleTask(id) {
    const task = this.getTask(id);
    if (task) {
      task.completed = !task.completed;
      task.completedAt = task.completed ? new Date().toISOString() : null;
      this.saveTasks();
      return task;
    }
    return null;
  }

  deleteTask(id) {
    const index = this.tasks.findIndex(task => task.id === id);
    if (index !== -1) {
      const deleted = this.tasks.splice(index, 1)[0];
      this.saveTasks();
      return deleted;
    }
    return null;
  }

  getTasksByDate(date) {
    const dateStr = new Date(date).toISOString().split('T')[0];
    return this.tasks.filter(task => 
      task.dueDate && task.dueDate === dateStr
    );
  }

  getTaskStats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter(task => task.completed).length;
    const pending = total - completed;
    const highPriority = this.tasks.filter(task => task.priority === 'high' && !task.completed).length;
    
    return { total, completed, pending, highPriority };
  }
}
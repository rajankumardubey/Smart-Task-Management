import { loadComponent } from './components/loader.js';
import { TaskManager } from './utils/taskManager.js';
import { ReminderManager } from './utils/reminderManager.js';
import { PlannerManager } from './utils/plannerManager.js';
import { UIController } from './utils/uiController.js';

class App {
  constructor() {
    this.taskManager = new TaskManager();
    this.reminderManager = new ReminderManager();
    this.plannerManager = new PlannerManager();
    this.uiController = new UIController();
    
    this.init();
  }

  async init() {
    // Load components
    await loadComponent('#badge-container');
    
    // Initialize UI
    this.setupEventListeners();
    this.updateDashboard();
    this.renderTasks();
    this.renderReminders();
    this.plannerManager.init();
    
    // Initialize icons
    lucide.createIcons();
    
    // Setup notification permission
    this.requestNotificationPermission();
  }

  setupEventListeners() {
    // Navigation
    this.setupNavigation();
    
    // Mobile menu
    this.setupMobileMenu();
    
    // Task management
    this.setupTaskEvents();
    
    // Reminder management
    this.setupReminderEvents();
    
    // Modal events
    this.setupModalEvents();
  }

  setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const tab = item.dataset.tab;
        this.switchTab(tab);
        
        // Update active state
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        
        // Close mobile menu if open
        document.getElementById('mobile-menu').classList.add('hidden');
      });
    });
  }

  setupMobileMenu() {
    const toggle = document.getElementById('mobile-menu-toggle');
    const menu = document.getElementById('mobile-menu');
    const backdrop = document.getElementById('mobile-menu-backdrop');
    
    toggle.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });
    
    backdrop.addEventListener('click', () => {
      menu.classList.add('hidden');
    });
  }

  setupTaskEvents() {
    // Add task button
    document.getElementById('add-task-btn').addEventListener('click', () => {
      this.uiController.openModal('task-modal');
    });
    
    // Task form
    document.getElementById('task-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleTaskSubmit();
    });
    
    // Task filters
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.renderTasks(btn.dataset.filter);
      });
    });
  }

  setupReminderEvents() {
    // Add reminder button
    document.getElementById('add-reminder-btn').addEventListener('click', () => {
      this.uiController.openModal('reminder-modal');
    });
    
    // Reminder form
    document.getElementById('reminder-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleReminderSubmit();
    });
  }

  setupModalEvents() {
    // Task modal
    document.getElementById('close-task-modal').addEventListener('click', () => {
      this.uiController.closeModal('task-modal');
    });
    
    document.getElementById('cancel-task-btn').addEventListener('click', () => {
      this.uiController.closeModal('task-modal');
    });
    
    document.getElementById('task-modal-backdrop').addEventListener('click', () => {
      this.uiController.closeModal('task-modal');
    });
    
    // Reminder modal
    document.getElementById('close-reminder-modal').addEventListener('click', () => {
      this.uiController.closeModal('reminder-modal');
    });
    
    document.getElementById('cancel-reminder-btn').addEventListener('click', () => {
      this.uiController.closeModal('reminder-modal');
    });
    
    document.getElementById('reminder-modal-backdrop').addEventListener('click', () => {
      this.uiController.closeModal('reminder-modal');
    });
  }

  switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
      tab.classList.add('hidden');
    });
    
    // Show selected tab
    document.getElementById(`${tabName}-tab`).classList.remove('hidden');
    
    // Refresh data for specific tabs
    if (tabName === 'planner') {
      this.plannerManager.refresh();
    }
  }

  handleTaskSubmit() {
    const form = document.getElementById('task-form');
    const formData = new FormData(form);
    
    const task = {
      title: document.getElementById('task-title-input').value,
      description: document.getElementById('task-desc-input').value,
      priority: document.getElementById('task-priority-input').value,
      dueDate: document.getElementById('task-due-input').value,
      completed: false,
      createdAt: new Date().toISOString()
    };
    
    this.taskManager.addTask(task);
    this.renderTasks();
    this.updateDashboard();
    this.uiController.closeModal('task-modal');
    form.reset();
    
    this.uiController.showNotification('Task created successfully!', 'success');
  }

  handleReminderSubmit() {
    const form = document.getElementById('reminder-form');
    
    const reminder = {
      title: document.getElementById('reminder-title-input').value,
      description: document.getElementById('reminder-desc-input').value,
      date: document.getElementById('reminder-date-input').value,
      time: document.getElementById('reminder-time-input').value,
      active: true,
      createdAt: new Date().toISOString()
    };
    
    this.reminderManager.addReminder(reminder);
    this.renderReminders();
    this.updateDashboard();
    this.uiController.closeModal('reminder-modal');
    form.reset();
    
    this.uiController.showNotification('Reminder created successfully!', 'success');
  }

  updateDashboard() {
    const tasks = this.taskManager.getAllTasks();
    const reminders = this.reminderManager.getAllReminders();
    
    const totalTasks = tasks.filter(t => !t.completed).length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const activeReminders = reminders.filter(r => r.active).length;
    
    document.getElementById('total-tasks-count').textContent = totalTasks;
    document.getElementById('completed-tasks-count').textContent = completedTasks;
    document.getElementById('total-reminders-count').textContent = activeReminders;
    
    // Update recent tasks
    this.renderRecentTasks();
  }

  renderRecentTasks() {
    const tasks = this.taskManager.getAllTasks().slice(0, 5);
    const container = document.getElementById('recent-tasks-list');
    
    if (tasks.length === 0) {
      container.innerHTML = `
        <div class="text-center py-8 opacity-70">
          <i data-lucide="inbox" class="w-12 h-12 mx-auto mb-4 opacity-50"></i>
          <p>No tasks yet. Create your first task!</p>
        </div>
      `;
    } else {
      container.innerHTML = tasks.map(task => `
        <div class="task-item glass-effect rounded-lg p-4 priority-${task.priority}">
          <div class="flex items-center justify-between">
            <div class="flex-1">
              <h4 class="font-semibold">${task.title}</h4>
              <p class="text-sm opacity-70">${task.description || 'No description'}</p>
              ${task.dueDate ? `<p class="text-xs opacity-50 mt-1">Due: ${new Date(task.dueDate).toLocaleDateString()}</p>` : ''}
            </div>
            <div class="flex items-center space-x-2">
              <span class="px-2 py-1 text-xs rounded-full ${this.getPriorityClass(task.priority)}">${task.priority}</span>
              ${task.completed ? '<i data-lucide="check-circle" class="w-5 h-5 text-green-400"></i>' : '<i data-lucide="circle" class="w-5 h-5 opacity-50"></i>'}
            </div>
          </div>
        </div>
      `).join('');
    }
    
    lucide.createIcons();
  }

  renderTasks(filter = 'all') {
    const tasks = this.taskManager.getFilteredTasks(filter);
    const container = document.getElementById('tasks-container');
    
    if (tasks.length === 0) {
      container.innerHTML = `
        <div class="text-center py-12">
          <i data-lucide="clipboard-list" class="w-16 h-16 mx-auto mb-4 opacity-50"></i>
          <p class="text-xl opacity-70">No tasks found. Create your first task!</p>
        </div>
      `;
    } else {
      container.innerHTML = tasks.map(task => `
        <div class="task-item card-3d glass-effect rounded-xl p-6 priority-${task.priority}" data-task-id="${task.id}">
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <div class="flex items-center space-x-3 mb-3">
                <button class="toggle-task ${task.completed ? 'text-green-400' : 'text-gray-400'}" data-task-id="${task.id}">
                  <i data-lucide="${task.completed ? 'check-circle' : 'circle'}" class="w-6 h-6"></i>
                </button>
                <h4 class="font-semibold text-lg ${task.completed ? 'line-through opacity-60' : ''}">${task.title}</h4>
              </div>
              
              ${task.description ? `<p class="text-sm opacity-80 mb-3 ml-9">${task.description}</p>` : ''}
              
              <div class="flex items-center space-x-4 ml-9">
                <span class="px-3 py-1 text-xs rounded-full ${this.getPriorityClass(task.priority)}">${task.priority} priority</span>
                ${task.dueDate ? `<span class="text-xs opacity-60">Due: ${new Date(task.dueDate).toLocaleDateString()}</span>` : ''}
                <span class="text-xs opacity-50">Created: ${new Date(task.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
            
            <div class="flex items-center space-x-2">
              <button class="edit-task p-2 hover:bg-white/10 rounded-lg" data-task-id="${task.id}">
                <i data-lucide="edit-2" class="w-4 h-4"></i>
              </button>
              <button class="delete-task p-2 hover:bg-red-500/20 rounded-lg text-red-400" data-task-id="${task.id}">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
        </div>
      `).join('');
    }
    
    this.attachTaskEventListeners();
    lucide.createIcons();
  }

  attachTaskEventListeners() {
    // Toggle task completion
    document.querySelectorAll('.toggle-task').forEach(btn => {
      btn.addEventListener('click', () => {
        const taskId = btn.dataset.taskId;
        this.taskManager.toggleTask(taskId);
        this.renderTasks(document.querySelector('.filter-btn.active').dataset.filter);
        this.updateDashboard();
      });
    });
    
    // Delete task
    document.querySelectorAll('.delete-task').forEach(btn => {
      btn.addEventListener('click', () => {
        const taskId = btn.dataset.taskId;
        if (confirm('Are you sure you want to delete this task?')) {
          this.taskManager.deleteTask(taskId);
          this.renderTasks(document.querySelector('.filter-btn.active').dataset.filter);
          this.updateDashboard();
          this.uiController.showNotification('Task deleted successfully!', 'success');
        }
      });
    });
  }

  renderReminders() {
    const reminders = this.reminderManager.getAllReminders();
    const container = document.getElementById('reminders-container');
    
    if (reminders.length === 0) {
      container.innerHTML = `
        <div class="text-center py-12">
          <i data-lucide="bell-off" class="w-16 h-16 mx-auto mb-4 opacity-50"></i>
          <p class="text-xl opacity-70">No reminders set. Create your first reminder!</p>
        </div>
      `;
    } else {
      container.innerHTML = reminders.map(reminder => `
        <div class="card-3d glass-effect rounded-xl p-6" data-reminder-id="${reminder.id}">
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <div class="flex items-center space-x-3 mb-3">
                <i data-lucide="bell" class="w-6 h-6 text-yellow-400"></i>
                <h4 class="font-semibold text-lg">${reminder.title}</h4>
              </div>
              
              ${reminder.description ? `<p class="text-sm opacity-80 mb-3 ml-9">${reminder.description}</p>` : ''}
              
              <div class="flex items-center space-x-4 ml-9">
                <span class="text-sm text-yellow-400">${new Date(reminder.date).toLocaleDateString()} at ${reminder.time}</span>
                <span class="px-2 py-1 text-xs rounded-full ${reminder.active ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}">
                  ${reminder.active ? 'Active' : 'Inactive'}
                </span>
              </div>
            </div>
            
            <div class="flex items-center space-x-2">
              <button class="toggle-reminder p-2 hover:bg-white/10 rounded-lg" data-reminder-id="${reminder.id}">
                <i data-lucide="${reminder.active ? 'bell-off' : 'bell'}" class="w-4 h-4"></i>
              </button>
              <button class="delete-reminder p-2 hover:bg-red-500/20 rounded-lg text-red-400" data-reminder-id="${reminder.id}">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
        </div>
      `).join('');
    }
    
    this.attachReminderEventListeners();
    lucide.createIcons();
  }

  attachReminderEventListeners() {
    // Toggle reminder
    document.querySelectorAll('.toggle-reminder').forEach(btn => {
      btn.addEventListener('click', () => {
        const reminderId = btn.dataset.reminderId;
        this.reminderManager.toggleReminder(reminderId);
        this.renderReminders();
        this.updateDashboard();
      });
    });
    
    // Delete reminder
    document.querySelectorAll('.delete-reminder').forEach(btn => {
      btn.addEventListener('click', () => {
        const reminderId = btn.dataset.reminderId;
        if (confirm('Are you sure you want to delete this reminder?')) {
          this.reminderManager.deleteReminder(reminderId);
          this.renderReminders();
          this.updateDashboard();
          this.uiController.showNotification('Reminder deleted successfully!', 'success');
        }
      });
    });
  }

  getPriorityClass(priority) {
    const classes = {
      low: 'bg-green-500/20 text-green-400',
      medium: 'bg-yellow-500/20 text-yellow-400',
      high: 'bg-red-500/20 text-red-400'
    };
    return classes[priority] || classes.low;
  }

  async requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  }
}

// Initialize the app
new App();
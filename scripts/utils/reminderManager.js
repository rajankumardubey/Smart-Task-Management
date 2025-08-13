export class ReminderManager {
  constructor() {
    this.reminders = this.loadReminders();
    this.checkReminders();
    this.startReminderCheck();
  }

  loadReminders() {
    const saved = localStorage.getItem('taskflow_reminders');
    return saved ? JSON.parse(saved) : [];
  }

  saveReminders() {
    localStorage.setItem('taskflow_reminders', JSON.stringify(this.reminders));
  }

  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  addReminder(reminder) {
    const newReminder = {
      id: this.generateId(),
      ...reminder
    };
    
    this.reminders.unshift(newReminder);
    this.saveReminders();
    return newReminder;
  }

  getAllReminders() {
    return [...this.reminders].sort((a, b) => {
      const dateA = new Date(`${a.date}T${a.time}`);
      const dateB = new Date(`${b.date}T${b.time}`);
      return dateA - dateB;
    });
  }

  getReminder(id) {
    return this.reminders.find(reminder => reminder.id === id);
  }

  updateReminder(id, updates) {
    const index = this.reminders.findIndex(reminder => reminder.id === id);
    if (index !== -1) {
      this.reminders[index] = { ...this.reminders[index], ...updates };
      this.saveReminders();
      return this.reminders[index];
    }
    return null;
  }

  toggleReminder(id) {
    const reminder = this.getReminder(id);
    if (reminder) {
      reminder.active = !reminder.active;
      this.saveReminders();
      return reminder;
    }
    return null;
  }

  deleteReminder(id) {
    const index = this.reminders.findIndex(reminder => reminder.id === id);
    if (index !== -1) {
      const deleted = this.reminders.splice(index, 1)[0];
      this.saveReminders();
      return deleted;
    }
    return null;
  }

  checkReminders() {
    if (!('Notification' in window) || Notification.permission !== 'granted') {
      return;
    }

    const now = new Date();
    const currentTime = now.getTime();

    this.reminders.forEach(reminder => {
      if (!reminder.active || reminder.notified) return;

      const reminderTime = new Date(`${reminder.date}T${reminder.time}`).getTime();
      const timeDiff = reminderTime - currentTime;

      // Show notification if reminder time is within 1 minute
      if (timeDiff <= 60000 && timeDiff > -60000) {
        this.showReminderNotification(reminder);
        reminder.notified = true;
        this.saveReminders();
      }
    });
  }

  showReminderNotification(reminder) {
    const notification = new Notification(reminder.title, {
      body: reminder.description || 'Reminder notification',
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      tag: reminder.id
    });

    notification.onclick = () => {
      window.focus();
      notification.close();
    };

    // Auto close after 5 seconds
    setTimeout(() => {
      notification.close();
    }, 5000);
  }

  startReminderCheck() {
    // Check every minute for due reminders
    setInterval(() => {
      this.checkReminders();
    }, 60000);
  }

  getRemindersByDate(date) {
    const dateStr = new Date(date).toISOString().split('T')[0];
    return this.reminders.filter(reminder => 
      reminder.date === dateStr && reminder.active
    );
  }

  getUpcomingReminders(days = 7) {
    const now = new Date();
    const future = new Date();
    future.setDate(now.getDate() + days);

    return this.reminders.filter(reminder => {
      if (!reminder.active) return false;
      
      const reminderDate = new Date(`${reminder.date}T${reminder.time}`);
      return reminderDate >= now && reminderDate <= future;
    }).sort((a, b) => {
      const dateA = new Date(`${a.date}T${a.time}`);
      const dateB = new Date(`${b.date}T${b.time}`);
      return dateA - dateB;
    });
  }
}
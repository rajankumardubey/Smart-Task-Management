export class PlannerManager {
  constructor() {
    this.currentDate = new Date();
    this.scheduleItems = this.loadSchedule();
  }

  init() {
    this.updateDateDisplay();
    this.generateTimeSlots();
    this.setupDateNavigation();
  }

  loadSchedule() {
    const saved = localStorage.getItem('taskflow_schedule');
    return saved ? JSON.parse(saved) : {};
  }

  saveSchedule() {
    localStorage.setItem('taskflow_schedule', JSON.stringify(this.scheduleItems));
  }

  updateDateDisplay() {
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
      dateElement.textContent = this.currentDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
  }

  setupDateNavigation() {
    document.getElementById('prev-day').addEventListener('click', () => {
      this.currentDate.setDate(this.currentDate.getDate() - 1);
      this.updateDateDisplay();
      this.generateTimeSlots();
    });

    document.getElementById('next-day').addEventListener('click', () => {
      this.currentDate.setDate(this.currentDate.getDate() + 1);
      this.updateDateDisplay();
      this.generateTimeSlots();
    });
  }

  generateTimeSlots() {
    const container = document.getElementById('schedule-grid');
    const dateKey = this.getDateKey(this.currentDate);
    const daySchedule = this.scheduleItems[dateKey] || {};
    
    // Generate 24-hour time slots
    const timeSlots = [];
    for (let hour = 0; hour < 24; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const timeKey = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const displayTime = this.formatTime(hour, minute);
        
        timeSlots.push({
          key: timeKey,
          display: displayTime,
          item: daySchedule[timeKey] || null
        });
      }
    }

    container.innerHTML = timeSlots.map(slot => `
      <div class="time-slot flex items-center justify-between p-3 rounded-lg hover:bg-white/5 border border-white/10" data-time="${slot.key}">
        <span class="text-sm font-medium w-16">${slot.display}</span>
        <div class="flex-1 ml-4">
          ${slot.item ? `
            <div class="schedule-item glass-effect rounded-lg p-3">
              <div class="flex items-center justify-between">
                <div>
                  <h5 class="font-semibold text-sm">${slot.item.title}</h5>
                  ${slot.item.description ? `<p class="text-xs opacity-70">${slot.item.description}</p>` : ''}
                </div>
                <button class="remove-schedule-item text-red-400 hover:text-red-300" data-time="${slot.key}">
                  <i data-lucide="x" class="w-4 h-4"></i>
                </button>
              </div>
            </div>
          ` : `
            <button class="add-schedule-item text-sm opacity-50 hover:opacity-100" data-time="${slot.key}">
              + Add event
            </button>
          `}
        </div>
      </div>
    `).join('');

    this.attachScheduleEventListeners();
    lucide.createIcons();
  }

  attachScheduleEventListeners() {
    // Add schedule item
    document.querySelectorAll('.add-schedule-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const time = btn.dataset.time;
        this.showScheduleInput(time);
      });
    });

    // Remove schedule item
    document.querySelectorAll('.remove-schedule-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const time = btn.dataset.time;
        this.removeScheduleItem(time);
      });
    });
  }

  showScheduleInput(time) {
    const title = prompt('Event title:');
    if (!title) return;

    const description = prompt('Event description (optional):') || '';
    
    this.addScheduleItem(time, { title, description });
  }

  addScheduleItem(time, item) {
    const dateKey = this.getDateKey(this.currentDate);
    
    if (!this.scheduleItems[dateKey]) {
      this.scheduleItems[dateKey] = {};
    }
    
    this.scheduleItems[dateKey][time] = {
      ...item,
      createdAt: new Date().toISOString()
    };
    
    this.saveSchedule();
    this.generateTimeSlots();
  }

  removeScheduleItem(time) {
    const dateKey = this.getDateKey(this.currentDate);
    
    if (this.scheduleItems[dateKey] && this.scheduleItems[dateKey][time]) {
      delete this.scheduleItems[dateKey][time];
      this.saveSchedule();
      this.generateTimeSlots();
    }
  }

  getDateKey(date) {
    return date.toISOString().split('T')[0];
  }

  formatTime(hour, minute) {
    const period = hour < 12 ? 'AM' : 'PM';
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    return `${displayHour}:${minute.toString().padStart(2, '0')} ${period}`;
  }

  refresh() {
    this.updateDateDisplay();
    this.generateTimeSlots();
  }

  getScheduleForDate(date) {
    const dateKey = this.getDateKey(date);
    return this.scheduleItems[dateKey] || {};
  }

  getTodaySchedule() {
    return this.getScheduleForDate(new Date());
  }
}
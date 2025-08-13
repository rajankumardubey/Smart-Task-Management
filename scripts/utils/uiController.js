export class UIController {
  constructor() {
    this.notifications = [];
  }

  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }
  }

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = 'auto';
      
      // Clear form if exists
      const form = modal.querySelector('form');
      if (form) {
        form.reset();
      }
    }
  }

  showNotification(message, type = 'info', duration = 3000) {
    const notification = this.createNotification(message, type);
    document.body.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => {
      notification.classList.add('show');
    }, 100);
    
    // Auto remove
    setTimeout(() => {
      this.removeNotification(notification);
    }, duration);
  }

  createNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification fixed top-4 right-4 z-50 transform translate-x-full transition-transform duration-300 ease-out`;
    
    const typeClasses = {
      success: 'bg-green-600 text-white',
      error: 'bg-red-600 text-white',
      warning: 'bg-yellow-600 text-white',
      info: 'bg-blue-600 text-white'
    };
    
    const icons = {
      success: 'check-circle',
      error: 'x-circle',
      warning: 'alert-triangle',
      info: 'info'
    };
    
    notification.innerHTML = `
      <div class="card-3d ${typeClasses[type]} rounded-lg p-4 shadow-lg flex items-center space-x-3">
        <i data-lucide="${icons[type]}" class="w-5 h-5 flex-shrink-0"></i>
        <span class="font-medium">${message}</span>
        <button class="close-notification ml-2 hover:opacity-75">
          <i data-lucide="x" class="w-4 h-4"></i>
        </button>
      </div>
    `;
    
    // Add close functionality
    notification.querySelector('.close-notification').addEventListener('click', () => {
      this.removeNotification(notification);
    });
    
    // Initialize lucide icons
    setTimeout(() => {
      lucide.createIcons();
    }, 0);
    
    return notification;
  }

  removeNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }

  showLoader(message = 'Loading...') {
    const loader = document.createElement('div');
    loader.id = 'app-loader';
    loader.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/50';
    
    loader.innerHTML = `
      <div class="card-3d glass-effect rounded-2xl p-8 flex flex-col items-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-white mb-4"></div>
        <p class="text-white font-medium">${message}</p>
      </div>
    `;
    
    document.body.appendChild(loader);
  }

  hideLoader() {
    const loader = document.getElementById('app-loader');
    if (loader) {
      loader.remove();
    }
  }

  animateElement(element, animation) {
    element.style.animation = animation;
    
    element.addEventListener('animationend', () => {
      element.style.animation = '';
    }, { once: true });
  }

  scrollToElement(element, offset = 0) {
    const elementPosition = element.offsetTop - offset;
    
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    });
  }

  formatDate(date, options = {}) {
    const defaultOptions = {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    };
    
    return new Date(date).toLocaleDateString('en-US', { ...defaultOptions, ...options });
  }

  formatTime(time) {
    return new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  }

  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }
}

// Add notification styles
const style = document.createElement('style');
style.textContent = `
  .notification.show {
    transform: translateX(0);
  }
  
  .nav-item {
    display: flex;
    align-items: center;
    space-x: 0.5rem;
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    transition: all 0.3s ease;
    cursor: pointer;
    background: transparent;
    border: none;
    color: inherit;
    font-size: inherit;
  }
  
  .nav-item:hover {
    background: rgba(255, 255, 255, 0.1);
  }
  
  .nav-item.active {
    background: rgba(59, 130, 246, 0.3);
    color: #60a5fa;
  }
  
  .nav-item i {
    margin-right: 0.5rem;
  }
  
  .filter-btn.active {
    background: rgba(59, 130, 246, 0.3);
    color: #60a5fa;
  }
  
  .tab-content {
    opacity: 1;
    transition: opacity 0.3s ease;
  }
  
  .tab-content.hidden {
    display: none;
  }
`;

document.head.appendChild(style);
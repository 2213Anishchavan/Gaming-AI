class MedicationReminder {
    constructor() {
        this.reminders = this.loadReminders();
        this.setupEventListeners();
        this.checkReminders();
        setInterval(() => this.checkReminders(), 60000); // Check every minute
    }

    setupEventListeners() {
        // Add medication reminder button
        const reminderSection = document.createElement('div');
        reminderSection.className = 'mt-6 p-4 bg-green-50 border-l-4 border-green-500 rounded';
        reminderSection.innerHTML = `
            <h3 class="text-lg font-semibold text-green-800 mb-3">
                <i class="fas fa-pills mr-2"></i>Medication Reminders
            </h3>
            <div class="space-y-3">
                <div class="flex gap-2">
                    <input type="text" id="medName" placeholder="Medication name" class="flex-1 px-3 py-2 border border-gray-300 rounded-lg">
                    <input type="time" id="medTime" class="px-3 py-2 border border-gray-300 rounded-lg">
                    <button onclick="addMedicationReminder()" class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
                        <i class="fas fa-plus mr-1"></i>Add
                    </button>
                </div>
                <div id="reminderList" class="space-y-2"></div>
            </div>
        `;
        
        // Insert after results section
        const resultsSection = document.getElementById('results');
        if (resultsSection) {
            resultsSection.querySelector('.glass-effect').appendChild(reminderSection);
        }
    }

    loadReminders() {
        const saved = localStorage.getItem('medicationReminders');
        return saved ? JSON.parse(saved) : [];
    }

    saveReminders() {
        localStorage.setItem('medicationReminders', JSON.stringify(this.reminders));
    }

    addReminder(name, time) {
        const reminder = {
            id: Date.now(),
            name: name,
            time: time,
            active: true,
            created: new Date().toISOString()
        };
        
        this.reminders.push(reminder);
        this.saveReminders();
        this.displayReminders();
        
        // Request notification permission
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }

    removeReminder(id) {
        this.reminders = this.reminders.filter(r => r.id !== id);
        this.saveReminders();
        this.displayReminders();
    }

    toggleReminder(id) {
        const reminder = this.reminders.find(r => r.id === id);
        if (reminder) {
            reminder.active = !reminder.active;
            this.saveReminders();
            this.displayReminders();
        }
    }

    displayReminders() {
        const listElement = document.getElementById('reminderList');
        if (!listElement) return;

        if (this.reminders.length === 0) {
            listElement.innerHTML = '<p class="text-gray-600 text-sm">No medication reminders set</p>';
            return;
        }

        listElement.innerHTML = this.reminders.map(reminder => `
            <div class="flex items-center justify-between p-3 bg-white rounded-lg border ${reminder.active ? 'border-green-300' : 'border-gray-300'}">
                <div class="flex items-center">
                    <input type="checkbox" ${reminder.active ? 'checked' : ''} 
                           onchange="toggleMedicationReminder(${reminder.id})"
                           class="mr-3">
                    <div>
                        <span class="font-medium ${reminder.active ? 'text-green-800' : 'text-gray-600'}">${reminder.name}</span>
                        <span class="text-sm text-gray-500 ml-2">${reminder.time}</span>
                    </div>
                </div>
                <button onclick="removeMedicationReminder(${reminder.id})" 
                        class="text-red-500 hover:text-red-700">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }

    checkReminders() {
        const now = new Date();
        const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        
        this.reminders.forEach(reminder => {
            if (reminder.active && reminder.time === currentTime) {
                this.showNotification(reminder);
            }
        });
    }

    showNotification(reminder) {
        // Browser notification
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Medication Reminder', {
                body: `Time to take ${reminder.name}`,
                icon: '/static/images/pill-icon.png',
                tag: `med-${reminder.id}`
            });
        }

        // In-app notification
        const notification = document.createElement('div');
        notification.className = 'fixed top-4 right-4 bg-green-600 text-white p-4 rounded-lg shadow-lg z-50 animate-pulse';
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-pills mr-3 text-2xl"></i>
                <div>
                    <h4 class="font-bold">Medication Reminder</h4>
                    <p>Time to take ${reminder.name}</p>
                </div>
                <button onclick="this.parentElement.parentElement.remove()" class="ml-4 text-white">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Auto-remove after 10 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 10000);
    }
}

// Global functions for HTML onclick handlers
let medicationReminder;

function addMedicationReminder() {
    const nameInput = document.getElementById('medName');
    const timeInput = document.getElementById('medTime');
    
    if (nameInput.value && timeInput.value) {
        medicationReminder.addReminder(nameInput.value, timeInput.value);
        nameInput.value = '';
        timeInput.value = '';
    }
}

function removeMedicationReminder(id) {
    medicationReminder.removeReminder(id);
}

function toggleMedicationReminder(id) {
    medicationReminder.toggleReminder(id);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    medicationReminder = new MedicationReminder();
});

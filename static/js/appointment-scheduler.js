class AppointmentScheduler {
    constructor() {
        this.appointments = this.loadAppointments();
        this.setupSchedulerUI();
    }

    loadAppointments() {
        const saved = localStorage.getItem('medicalAppointments');
        return saved ? JSON.parse(saved) : [];
    }

    saveAppointments() {
        localStorage.setItem('medicalAppointments', JSON.stringify(this.appointments));
    }

    setupSchedulerUI() {
        // Create scheduler section
        const schedulerSection = document.createElement('div');
        schedulerSection.id = 'appointmentSchedulerSection';
        schedulerSection.className = 'hidden';
        schedulerSection.innerHTML = `
            <div class="glass-effect rounded-2xl shadow-2xl p-8 mb-6">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-2xl font-bold text-gray-800">
                        <i class="fas fa-calendar-check mr-2"></i>Appointment Scheduler
                    </h2>
                    <button onclick="toggleAppointmentScheduler()" class="text-gray-500 hover:text-gray-700">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>

                <!-- New Appointment Form -->
                <div class="bg-green-50 rounded-lg p-4 mb-6">
                    <h3 class="text-lg font-semibold text-green-800 mb-3">Schedule New Appointment</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <input type="text" id="doctorName" placeholder="Doctor/Hospital Name" 
                               class="px-3 py-2 border border-gray-300 rounded-lg">
                        <select id="appointmentType" class="px-3 py-2 border border-gray-300 rounded-lg">
                            <option value="">Select Type</option>
                            <option value="general">General Consultation</option>
                            <option value="specialist">Specialist Visit</option>
                            <option value="followup">Follow-up</option>
                            <option value="emergency">Emergency Visit</option>
                            <option value="telemedicine">Telemedicine</option>
                            <option value="lab">Lab Test</option>
                            <option value="imaging">Imaging</option>
                        </select>
                        <input type="date" id="appointmentDate" class="px-3 py-2 border border-gray-300 rounded-lg">
                        <input type="time" id="appointmentTime" class="px-3 py-2 border border-gray-300 rounded-lg">
                        <input type="text" id="appointmentLocation" placeholder="Location/Hospital" 
                               class="px-3 py-2 border border-gray-300 rounded-lg">
                        <input type="tel" id="appointmentPhone" placeholder="Contact Number" 
                               class="px-3 py-2 border border-gray-300 rounded-lg">
                    </div>
                    <textarea id="appointmentNotes" placeholder="Reason for visit / Notes" 
                              class="w-full mt-3 px-3 py-2 border border-gray-300 rounded-lg" rows="2"></textarea>
                    <div class="flex gap-3 mt-3">
                        <button onclick="addAppointment()" 
                                class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
                            <i class="fas fa-plus mr-2"></i>Schedule Appointment
                        </button>
                        <button onclick="findNearbyHospitals()" 
                                class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                            <i class="fas fa-hospital mr-2"></i>Find Nearby Hospitals
                        </button>
                    </div>
                </div>

                <!-- Calendar View -->
                <div class="bg-white rounded-lg p-4 mb-6 border border-gray-200">
                    <div class="flex justify-between items-center mb-3">
                        <h3 class="text-lg font-semibold text-gray-800">Upcoming Appointments</h3>
                        <div class="flex gap-2">
                            <button onclick="previousMonth()" class="text-gray-600 hover:text-gray-800">
                                <i class="fas fa-chevron-left"></i>
                            </button>
                            <span id="currentMonth" class="font-medium"></span>
                            <button onclick="nextMonth()" class="text-gray-600 hover:text-gray-800">
                                <i class="fas fa-chevron-right"></i>
                            </button>
                        </div>
                    </div>
                    <div id="calendarGrid" class="grid grid-cols-7 gap-1 text-center text-sm">
                        <!-- Calendar will be generated here -->
                    </div>
                </div>

                <!-- Appointments List -->
                <div class="bg-white rounded-lg p-4 border border-gray-200">
                    <div class="flex justify-between items-center mb-3">
                        <h3 class="text-lg font-semibold text-gray-800">Scheduled Appointments</h3>
                        <button onclick="exportAppointments()" 
                                class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 text-sm">
                            <i class="fas fa-download mr-2"></i>Export
                        </button>
                    </div>
                    <div id="appointmentsList" class="space-y-2 max-h-96 overflow-y-auto"></div>
                </div>

                <!-- Telemedicine Section -->
                <div class="mt-6 bg-purple-50 rounded-lg p-4">
                    <h3 class="text-lg font-semibold text-purple-800 mb-3">Telemedicine Options</h3>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <button onclick="startVideoConsultation()" 
                                class="bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700">
                            <i class="fas fa-video mr-2"></i>Start Video Call
                        </button>
                        <button onclick="scheduleTelemedicine()" 
                                class="bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700">
                            <i class="fas fa-calendar-plus mr-2"></i>Schedule Telemedicine
                        </button>
                        <button onclick="viewTelemedicineResources()" 
                                class="bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700">
                            <i class="fas fa-info-circle mr-2"></i>Resources
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Add scheduler button to navigation
        this.addSchedulerButton();
        
        // Insert scheduler section
        const interactionSection = document.getElementById('drugInteractionSection');
        if (interactionSection) {
            interactionSection.parentNode.insertBefore(schedulerSection, interactionSection.nextSibling);
        }

        // Initialize calendar
        this.currentDate = new Date();
        this.displayCalendar();
        
        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('appointmentDate').min = today;
        
        // Display existing appointments
        this.displayAppointments();
    }

    addSchedulerButton() {
        const navButton = document.createElement('button');
        navButton.className = 'fixed top-4 right-52 bg-white shadow-lg rounded-full p-3 hover:shadow-xl transition-all duration-300 z-40';
        navButton.innerHTML = '<i class="fas fa-calendar-alt text-green-600 text-xl"></i>';
        navButton.onclick = () => toggleAppointmentScheduler();
        navButton.title = 'Appointment Scheduler';
        document.body.appendChild(navButton);
    }

    addAppointment() {
        const appointment = {
            id: Date.now(),
            doctor: document.getElementById('doctorName').value,
            type: document.getElementById('appointmentType').value,
            date: document.getElementById('appointmentDate').value,
            time: document.getElementById('appointmentTime').value,
            location: document.getElementById('appointmentLocation').value,
            phone: document.getElementById('appointmentPhone').value,
            notes: document.getElementById('appointmentNotes').value,
            status: 'scheduled',
            createdAt: new Date().toISOString()
        };

        // Validation
        if (!appointment.doctor || !appointment.date || !appointment.time) {
            this.showNotification('Please fill in doctor name, date, and time', 'warning');
            return;
        }

        this.appointments.push(appointment);
        this.saveAppointments();
        this.displayAppointments();
        this.displayCalendar();
        
        // Clear form
        document.getElementById('doctorName').value = '';
        document.getElementById('appointmentType').value = '';
        document.getElementById('appointmentDate').value = '';
        document.getElementById('appointmentTime').value = '';
        document.getElementById('appointmentLocation').value = '';
        document.getElementById('appointmentPhone').value = '';
        document.getElementById('appointmentNotes').value = '';
        
        this.showNotification('Appointment scheduled successfully!', 'success');
        this.setAppointmentReminder(appointment);
    }

    removeAppointment(id) {
        this.appointments = this.appointments.filter(a => a.id !== id);
        this.saveAppointments();
        this.displayAppointments();
        this.displayCalendar();
    }

    updateAppointmentStatus(id, status) {
        const appointment = this.appointments.find(a => a.id === id);
        if (appointment) {
            appointment.status = status;
            this.saveAppointments();
            this.displayAppointments();
        }
    }

    displayAppointments() {
        const container = document.getElementById('appointmentsList');
        if (!container) return;

        if (this.appointments.length === 0) {
            container.innerHTML = '<p class="text-gray-500 text-center py-4">No appointments scheduled</p>';
            return;
        }

        // Sort by date and time
        const sortedAppointments = [...this.appointments].sort((a, b) => {
            const dateA = new Date(a.date + ' ' + a.time);
            const dateB = new Date(b.date + ' ' + b.time);
            return dateA - dateB;
        });

        container.innerHTML = sortedAppointments.map(appointment => {
            const appointmentDate = new Date(appointment.date + ' ' + appointment.time);
            const isPast = appointmentDate < new Date();
            const statusColor = this.getStatusColor(appointment.status);
            const typeIcon = this.getTypeIcon(appointment.type);
            
            return `
                <div class="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 ${isPast ? 'opacity-60' : ''}">
                    <div class="flex justify-between items-start">
                        <div class="flex-1">
                            <div class="flex items-center gap-2 mb-1">
                                <i class="fas ${typeIcon} text-gray-600"></i>
                                <span class="font-semibold text-gray-800">${appointment.doctor}</span>
                                <span class="px-2 py-1 rounded-full text-xs ${statusColor}">${appointment.status}</span>
                            </div>
                            <div class="text-sm text-gray-600">
                                <i class="fas fa-calendar mr-1"></i>${appointment.date} at ${appointment.time}
                            </div>
                            ${appointment.location ? `<div class="text-sm text-gray-600"><i class="fas fa-map-marker-alt mr-1"></i>${appointment.location}</div>` : ''}
                            ${appointment.notes ? `<div class="text-sm text-gray-700 mt-2">${appointment.notes}</div>` : ''}
                        </div>
                        <div class="flex gap-2">
                            ${!isPast && appointment.status === 'scheduled' ? `
                                <button onclick="updateAppointmentStatus(${appointment.id}, 'completed')" 
                                        class="text-green-600 hover:text-green-800" title="Mark as completed">
                                    <i class="fas fa-check"></i>
                                </button>
                            ` : ''}
                            <button onclick="removeAppointment(${appointment.id})" 
                                    class="text-red-500 hover:text-red-700" title="Cancel appointment">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    getStatusColor(status) {
        const colors = {
            'scheduled': 'bg-blue-100 text-blue-800',
            'completed': 'bg-green-100 text-green-800',
            'cancelled': 'bg-red-100 text-red-800'
        };
        return colors[status] || colors['scheduled'];
    }

    getTypeIcon(type) {
        const icons = {
            'general': 'fa-user-md',
            'specialist': 'fa-stethoscope',
            'followup': 'fa-calendar-check',
            'emergency': 'fa-ambulance',
            'telemedicine': 'fa-video',
            'lab': 'fa-vial',
            'imaging': 'fa-x-ray'
        };
        return icons[type] || 'fa-user-md';
    }

    displayCalendar() {
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                          'July', 'August', 'September', 'October', 'November', 'December'];
        
        document.getElementById('currentMonth').textContent = 
            `${monthNames[this.currentDate.getMonth()]} ${this.currentDate.getFullYear()}`;
        
        const firstDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1);
        const lastDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 0);
        const prevLastDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 0);
        
        const firstDayIndex = firstDay.getDay();
        const lastDayIndex = lastDay.getDay();
        const nextDays = 7 - lastDayIndex - 1;
        
        let days = '';
        
        // Previous month days
        for (let x = firstDayIndex; x > 0; x--) {
            days += `<div class="text-gray-400 p-2">${prevLastDay.getDate() - x + 1}</div>`;
        }
        
        // Current month days
        for (let i = 1; i <= lastDay.getDate(); i++) {
            const dateStr = `${this.currentDate.getFullYear()}-${String(this.currentDate.getMonth() + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
            const hasAppointment = this.appointments.some(a => a.date === dateStr);
            const isToday = i === new Date().getDate() && 
                           this.currentDate.getMonth() === new Date().getMonth() &&
                           this.currentDate.getFullYear() === new Date().getFullYear();
            
            days += `<div class="p-2 cursor-pointer hover:bg-gray-100 ${isToday ? 'bg-blue-100 font-bold' : ''} ${hasAppointment ? 'text-green-600 font-semibold' : ''}">
                ${i}
                ${hasAppointment ? '<div class="text-xs">•</div>' : ''}
            </div>`;
        }
        
        // Next month days
        for (let j = 1; j <= nextDays; j++) {
            days += `<div class="text-gray-400 p-2">${j}</div>`;
        }
        
        document.getElementById('calendarGrid').innerHTML = days;
    }

    previousMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() - 1);
        this.displayCalendar();
    }

    nextMonth() {
        this.currentDate.setMonth(this.currentDate.getMonth() + 1);
        this.displayCalendar();
    }

    setAppointmentReminder(appointment) {
        const appointmentDate = new Date(appointment.date + ' ' + appointment.time);
        const now = new Date();
        const timeDiff = appointmentDate - now;
        
        // Set reminder for 1 day before
        const reminderTime = timeDiff - (24 * 60 * 60 * 1000);
        
        if (reminderTime > 0) {
            setTimeout(() => {
                this.showAppointmentReminder(appointment);
            }, reminderTime);
        }
    }

    showAppointmentReminder(appointment) {
        const notification = document.createElement('div');
        notification.className = 'fixed top-20 right-4 bg-blue-600 text-white p-4 rounded-lg shadow-lg z-50 max-w-sm';
        notification.innerHTML = `
            <div class="flex items-start">
                <i class="fas fa-bell mr-3 mt-1"></i>
                <div>
                    <h4 class="font-bold mb-1">Appointment Reminder</h4>
                    <p class="text-sm">You have an appointment tomorrow with ${appointment.doctor} at ${appointment.time}</p>
                    <button onclick="this.parentElement.parentElement.parentElement.remove()" 
                            class="mt-2 text-xs bg-white text-blue-600 px-2 py-1 rounded">Dismiss</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Auto-remove after 10 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 10000);
        
        // Browser notification
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Appointment Reminder', {
                body: `Appointment tomorrow with ${appointment.doctor} at ${appointment.time}`,
                icon: '/static/images/calendar-icon.png'
            });
        }
    }

    findNearbyHospitals() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                
                // Open Google Maps with nearby hospitals
                const url = `https://www.google.com/maps/search/hospitals+near+${lat},${lon}`;
                window.open(url, '_blank');
                
                this.showNotification('Opening nearby hospitals on map...', 'info');
            }, (error) => {
                // Fallback to manual search
                window.open('https://www.google.com/maps/search/hospitals', '_blank');
                this.showNotification('Please enable location for better results', 'info');
            });
        } else {
            window.open('https://www.google.com/maps/search/hospitals', '_blank');
        }
    }

    startVideoConsultation() {
        // Simulate video consultation
        this.showNotification('Starting secure video consultation...', 'info');
        
        setTimeout(() => {
            this.showNotification('Video consultation feature would connect to telemedicine platform', 'info');
        }, 2000);
    }

    scheduleTelemedicine() {
        document.getElementById('appointmentType').value = 'telemedicine';
        document.getElementById('doctorName').focus();
        this.showNotification('Select telemedicine type and fill in the form', 'info');
    }

    viewTelemedicineResources() {
        this.showNotification('Telemedicine resources: Check your insurance coverage, test your internet connection, prepare medical history', 'info');
    }

    exportAppointments() {
        const data = this.createExportData();
        this.downloadData(data);
    }

    createExportData() {
        const sortedAppointments = [...this.appointments].sort((a, b) => {
            const dateA = new Date(a.date + ' ' + a.time);
            const dateB = new Date(b.date + ' ' + b.time);
            return dateA - dateB;
        });
        
        let csv = 'Date,Time,Doctor,Type,Location,Status,Notes\n';
        sortedAppointments.forEach(appointment => {
            csv += `"${appointment.date}","${appointment.time}","${appointment.doctor}","${appointment.type}","${appointment.location}","${appointment.status}","${appointment.notes || ''}"\n`;
        });
        
        return csv;
    }

    downloadData(content) {
        const blob = new Blob([content], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `appointments-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        this.showNotification('Appointments exported!', 'success');
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        const bgColor = type === 'success' ? 'bg-green-600' : type === 'warning' ? 'bg-yellow-600' : 'bg-blue-600';
        notification.className = `fixed top-20 right-4 ${bgColor} text-white p-4 rounded-lg shadow-lg z-50`;
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-info-circle mr-3"></i>
                <p>${message}</p>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 3000);
    }
}

// Global functions
let appointmentScheduler;

function toggleAppointmentScheduler() {
    const section = document.getElementById('appointmentSchedulerSection');
    if (section) {
        section.classList.toggle('hidden');
    }
}

function addAppointment() {
    appointmentScheduler.addAppointment();
}

function removeAppointment(id) {
    appointmentScheduler.removeAppointment(id);
}

function updateAppointmentStatus(id, status) {
    appointmentScheduler.updateAppointmentStatus(id, status);
}

function previousMonth() {
    appointmentScheduler.previousMonth();
}

function nextMonth() {
    appointmentScheduler.nextMonth();
}

function findNearbyHospitals() {
    appointmentScheduler.findNearbyHospitals();
}

function startVideoConsultation() {
    appointmentScheduler.startVideoConsultation();
}

function scheduleTelemedicine() {
    appointmentScheduler.scheduleTelemedicine();
}

function viewTelemedicineResources() {
    appointmentScheduler.viewTelemedicineResources();
}

function exportAppointments() {
    appointmentScheduler.exportAppointments();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    appointmentScheduler = new AppointmentScheduler();
});

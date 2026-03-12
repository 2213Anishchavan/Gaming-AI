class SymptomTracker {
    constructor() {
        this.symptoms = this.loadSymptoms();
        this.setupTrackerUI();
        this.initializeChart();
    }

    loadSymptoms() {
        const saved = localStorage.getItem('symptomTracker');
        return saved ? JSON.parse(saved) : [];
    }

    saveSymptoms() {
        localStorage.setItem('symptomTracker', JSON.stringify(this.symptoms));
    }

    setupTrackerUI() {
        // Create tracker section
        const trackerSection = document.createElement('div');
        trackerSection.id = 'symptomTrackerSection';
        trackerSection.className = 'hidden';
        trackerSection.innerHTML = `
            <div class="glass-effect rounded-2xl shadow-2xl p-8 mb-6">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-2xl font-bold text-gray-800">
                        <i class="fas fa-chart-line mr-2"></i>Symptom Tracker
                    </h2>
                    <button onclick="toggleSymptomTracker()" class="text-gray-500 hover:text-gray-700">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>

                <!-- Add New Symptom Entry -->
                <div class="bg-blue-50 rounded-lg p-4 mb-6">
                    <h3 class="text-lg font-semibold text-blue-800 mb-3">Log New Symptoms</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                        <input type="text" id="symptomName" placeholder="Symptom name" 
                               class="px-3 py-2 border border-gray-300 rounded-lg">
                        <select id="symptomSeverity" class="px-3 py-2 border border-gray-300 rounded-lg">
                            <option value="1">Mild (1)</option>
                            <option value="2">Moderate (2)</option>
                            <option value="3">Severe (3)</option>
                            <option value="4">Very Severe (4)</option>
                            <option value="5">Extreme (5)</option>
                        </select>
                        <input type="datetime-local" id="symptomDateTime" 
                               class="px-3 py-2 border border-gray-300 rounded-lg">
                        <button onclick="addSymptomEntry()" 
                                class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                            <i class="fas fa-plus mr-2"></i>Add Entry
                        </button>
                    </div>
                    <textarea id="symptomNotes" placeholder="Additional notes..." 
                              class="w-full mt-3 px-3 py-2 border border-gray-300 rounded-lg" rows="2"></textarea>
                </div>

                <!-- Chart Section -->
                <div class="bg-white rounded-lg p-4 mb-6 border border-gray-200">
                    <h3 class="text-lg font-semibold text-gray-800 mb-3">Symptom Trends</h3>
                    <canvas id="symptomChart" width="400" height="200"></canvas>
                </div>

                <!-- Symptom History -->
                <div class="bg-white rounded-lg p-4 border border-gray-200">
                    <div class="flex justify-between items-center mb-3">
                        <h3 class="text-lg font-semibold text-gray-800">Recent Entries</h3>
                        <button onclick="exportSymptomData()" 
                                class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 text-sm">
                            <i class="fas fa-download mr-2"></i>Export Data
                        </button>
                    </div>
                    <div id="symptomHistory" class="space-y-2 max-h-96 overflow-y-auto"></div>
                </div>
            </div>
        `;

        // Add tracker button to navigation
        this.addTrackerButton();
        
        // Insert tracker section
        const profileSection = document.getElementById('patientProfileSection');
        if (profileSection) {
            profileSection.parentNode.insertBefore(trackerSection, profileSection.nextSibling);
        }

        // Set current datetime
        const now = new Date();
        now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
        document.getElementById('symptomDateTime').value = now.toISOString().slice(0, 16);

        // Display existing symptoms
        this.displaySymptoms();
    }

    addTrackerButton() {
        const navButton = document.createElement('button');
        navButton.className = 'fixed top-4 right-20 bg-white shadow-lg rounded-full p-3 hover:shadow-xl transition-all duration-300 z-40';
        navButton.innerHTML = '<i class="fas fa-chart-area text-blue-600 text-xl"></i>';
        navButton.onclick = () => toggleSymptomTracker();
        navButton.title = 'Symptom Tracker';
        document.body.appendChild(navButton);
    }

    addSymptomEntry(symptomName, severity, dateTime, notes) {
        const entry = {
            id: Date.now(),
            name: symptomName,
            severity: parseInt(severity),
            dateTime: dateTime,
            notes: notes,
            timestamp: new Date(dateTime).getTime()
        };

        this.symptoms.push(entry);
        this.saveSymptoms();
        this.displaySymptoms();
        this.updateChart();
        
        // Clear form
        document.getElementById('symptomName').value = '';
        document.getElementById('symptomNotes').value = '';
        
        // Reset datetime to current
        const now = new Date();
        now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
        document.getElementById('symptomDateTime').value = now.toISOString().slice(0, 16);
        
        this.showNotification('Symptom entry added!', 'success');
    }

    removeSymptomEntry(id) {
        this.symptoms = this.symptoms.filter(s => s.id !== id);
        this.saveSymptoms();
        this.displaySymptoms();
        this.updateChart();
    }

    displaySymptoms() {
        const container = document.getElementById('symptomHistory');
        if (!container) return;

        if (this.symptoms.length === 0) {
            container.innerHTML = '<p class="text-gray-500 text-center py-4">No symptom entries yet</p>';
            return;
        }

        // Sort by timestamp (newest first)
        const sortedSymptoms = [...this.symptoms].sort((a, b) => b.timestamp - a.timestamp);

        container.innerHTML = sortedSymptoms.map(symptom => {
            const date = new Date(symptom.dateTime);
            const severityColor = this.getSeverityColor(symptom.severity);
            const severityText = this.getSeverityText(symptom.severity);
            
            return `
                <div class="border border-gray-200 rounded-lg p-3 hover:bg-gray-50">
                    <div class="flex justify-between items-start">
                        <div class="flex-1">
                            <div class="flex items-center gap-2 mb-1">
                                <span class="font-semibold text-gray-800">${symptom.name}</span>
                                <span class="px-2 py-1 rounded-full text-xs ${severityColor}">${severityText}</span>
                            </div>
                            <div class="text-sm text-gray-600">
                                <i class="fas fa-clock mr-1"></i>
                                ${date.toLocaleString()}
                            </div>
                            ${symptom.notes ? `<div class="text-sm text-gray-700 mt-2">${symptom.notes}</div>` : ''}
                        </div>
                        <button onclick="removeSymptomEntry(${symptom.id})" 
                                class="text-red-500 hover:text-red-700 ml-3">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    getSeverityColor(severity) {
        const colors = {
            1: 'bg-green-100 text-green-800',
            2: 'bg-yellow-100 text-yellow-800',
            3: 'bg-orange-100 text-orange-800',
            4: 'bg-red-100 text-red-800',
            5: 'bg-purple-100 text-purple-800'
        };
        return colors[severity] || colors[1];
    }

    getSeverityText(severity) {
        const texts = {
            1: 'Mild',
            2: 'Moderate',
            3: 'Severe',
            4: 'Very Severe',
            5: 'Extreme'
        };
        return texts[severity] || 'Mild';
    }

    initializeChart() {
        const canvas = document.getElementById('symptomChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        this.chart = {
            ctx: ctx,
            canvas: canvas
        };
        
        this.updateChart();
    }

    updateChart() {
        if (!this.chart) return;

        const ctx = this.chart.ctx;
        const canvas = this.chart.canvas;
        
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        if (this.symptoms.length === 0) {
            ctx.fillStyle = '#9CA3AF';
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('No data to display', canvas.width / 2, canvas.height / 2);
            return;
        }

        // Group symptoms by name and date
        const last7Days = this.getLast7DaysData();
        
        // Draw simple line chart
        this.drawLineChart(last7Days);
    }

    getLast7DaysData() {
        const now = new Date();
        const days = [];
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date(now);
            date.setDate(date.getDate() - i);
            date.setHours(0, 0, 0, 0);
            
            const dayEnd = new Date(date);
            dayEnd.setHours(23, 59, 59, 999);
            
            const daySymptoms = this.symptoms.filter(s => {
                const symptomDate = new Date(s.dateTime);
                return symptomDate >= date && symptomDate <= dayEnd;
            });
            
            days.push({
                date: date.toLocaleDateString(),
                symptoms: daySymptoms,
                avgSeverity: daySymptoms.length > 0 
                    ? daySymptoms.reduce((sum, s) => sum + s.severity, 0) / daySymptoms.length 
                    : 0
            });
        }
        
        return days;
    }

    drawLineChart(data) {
        const ctx = this.chart.ctx;
        const canvas = this.chart.canvas;
        const padding = 40;
        const chartWidth = canvas.width - padding * 2;
        const chartHeight = canvas.height - padding * 2;
        
        // Find max severity for scaling
        const maxSeverity = Math.max(...data.map(d => d.avgSeverity), 5);
        
        // Draw axes
        ctx.strokeStyle = '#E5E7EB';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padding, padding);
        ctx.lineTo(padding, canvas.height - padding);
        ctx.lineTo(canvas.width - padding, canvas.height - padding);
        ctx.stroke();
        
        // Draw data points and lines
        ctx.strokeStyle = '#3B82F6';
        ctx.fillStyle = '#3B82F6';
        ctx.lineWidth = 2;
        
        const points = data.map((day, index) => {
            const x = padding + (index / (data.length - 1)) * chartWidth;
            const y = canvas.height - padding - (day.avgSeverity / maxSeverity) * chartHeight;
            return { x, y, severity: day.avgSeverity };
        });
        
        // Draw line
        ctx.beginPath();
        points.forEach((point, index) => {
            if (index === 0) {
                ctx.moveTo(point.x, point.y);
            } else {
                ctx.lineTo(point.x, point.y);
            }
        });
        ctx.stroke();
        
        // Draw points
        points.forEach(point => {
            ctx.beginPath();
            ctx.arc(point.x, point.y, 4, 0, 2 * Math.PI);
            ctx.fill();
        });
        
        // Draw labels
        ctx.fillStyle = '#6B7280';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        
        data.forEach((day, index) => {
            const x = padding + (index / (data.length - 1)) * chartWidth;
            ctx.fillText(day.date.split('/')[0], x, canvas.height - padding + 20);
        });
        
        // Y-axis labels
        ctx.textAlign = 'right';
        for (let i = 0; i <= 5; i++) {
            const y = canvas.height - padding - (i / 5) * chartHeight;
            ctx.fillText(i.toString(), padding - 10, y + 4);
        }
    }

    exportSymptomData() {
        const data = this.createExportData();
        this.downloadData(data);
    }

    createExportData() {
        const sortedSymptoms = [...this.symptoms].sort((a, b) => a.timestamp - b.timestamp);
        
        let csv = 'Date,Symptom,Severity,Notes\n';
        sortedSymptoms.forEach(symptom => {
            const date = new Date(symptom.dateTime).toLocaleString();
            csv += `"${date}","${symptom.name}",${symptom.severity},"${symptom.notes || ''}"\n`;
        });
        
        return csv;
    }

    downloadData(content) {
        const blob = new Blob([content], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `symptom-tracker-${new Date().toISOString().split('T')[0]}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        this.showNotification('Symptom data exported!', 'success');
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        const bgColor = type === 'success' ? 'bg-green-600' : 'bg-blue-600';
        notification.className = `fixed top-20 right-4 ${bgColor} text-white p-4 rounded-lg shadow-lg z-50`;
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-check-circle mr-3"></i>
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
let symptomTracker;

function toggleSymptomTracker() {
    const section = document.getElementById('symptomTrackerSection');
    if (section) {
        section.classList.toggle('hidden');
    }
}

function addSymptomEntry() {
    const name = document.getElementById('symptomName').value;
    const severity = document.getElementById('symptomSeverity').value;
    const dateTime = document.getElementById('symptomDateTime').value;
    const notes = document.getElementById('symptomNotes').value;
    
    if (name && dateTime) {
        symptomTracker.addSymptomEntry(name, severity, dateTime, notes);
    } else {
        alert('Please fill in symptom name and date/time');
    }
}

function removeSymptomEntry(id) {
    symptomTracker.removeSymptomEntry(id);
}

function exportSymptomData() {
    symptomTracker.exportSymptomData();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    symptomTracker = new SymptomTracker();
});

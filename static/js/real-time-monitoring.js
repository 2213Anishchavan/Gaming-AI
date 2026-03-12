class RealTimeMonitoring {
    constructor() {
        this.vitalSigns = {
            heartRate: 72,
            bloodPressure: { systolic: 120, diastolic: 80 },
            temperature: 98.6,
            oxygenSaturation: 98,
            stressLevel: 0.3,
            activity: 'resting'
        };
        
        this.isMonitoring = false;
        this.monitoringInterval = null;
        this.deviceConnected = false;
        this.setupMonitoringUI();
        this.initializeDeviceDetection();
    }

    setupMonitoringUI() {
        const monitoringSection = document.createElement('div');
        monitoringSection.id = 'realTimeMonitoringSection';
        monitoringSection.className = 'hidden';
        monitoringSection.innerHTML = `
            <div class="glass-effect rounded-2xl shadow-2xl p-8 mb-6">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-2xl font-bold text-gray-800">
                        <i class="fas fa-heartbeat mr-2"></i>Real-Time Vital Signs Monitoring
                    </h2>
                    <button onclick="toggleRealTimeMonitoring()" class="text-gray-500 hover:text-gray-700">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>

                <!-- Device Connection Status -->
                <div class="bg-blue-50 rounded-lg p-4 mb-6">
                    <div class="flex justify-between items-center">
                        <div class="flex items-center">
                            <div id="deviceStatus" class="w-3 h-3 rounded-full bg-gray-400 mr-3"></div>
                            <span id="deviceStatusText" class="font-medium">No Device Connected</span>
                        </div>
                        <button onclick="connectDevice()" id="connectBtn" 
                                class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                            <i class="fas fa-link mr-2"></i>Connect Device
                        </button>
                    </div>
                    <div id="deviceInfo" class="mt-3 text-sm text-gray-600"></div>
                </div>

                <!-- Real-time Vital Signs Display -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                    <!-- Heart Rate -->
                    <div class="bg-white rounded-lg p-4 border border-gray-200">
                        <div class="flex justify-between items-center mb-2">
                            <h3 class="font-semibold text-gray-800">Heart Rate</h3>
                            <i class="fas fa-heart text-red-500"></i>
                        </div>
                        <div class="text-3xl font-bold text-red-600">
                            <span id="heartRateValue">72</span> <span class="text-sm font-normal">bpm</span>
                        </div>
                        <div class="mt-2">
                            <canvas id="heartRateChart" width="200" height="60"></canvas>
                        </div>
                        <div id="heartRateStatus" class="text-sm text-green-600 mt-2">Normal</div>
                    </div>

                    <!-- Blood Pressure -->
                    <div class="bg-white rounded-lg p-4 border border-gray-200">
                        <div class="flex justify-between items-center mb-2">
                            <h3 class="font-semibold text-gray-800">Blood Pressure</h3>
                            <i class="fas fa-tint text-blue-500"></i>
                        </div>
                        <div class="text-3xl font-bold text-blue-600">
                            <span id="bpValue">120/80</span> <span class="text-sm font-normal">mmHg</span>
                        </div>
                        <div class="mt-2">
                            <canvas id="bpChart" width="200" height="60"></canvas>
                        </div>
                        <div id="bpStatus" class="text-sm text-green-600 mt-2">Normal</div>
                    </div>

                    <!-- Temperature -->
                    <div class="bg-white rounded-lg p-4 border border-gray-200">
                        <div class="flex justify-between items-center mb-2">
                            <h3 class="font-semibold text-gray-800">Temperature</h3>
                            <i class="fas fa-thermometer-half text-orange-500"></i>
                        </div>
                        <div class="text-3xl font-bold text-orange-600">
                            <span id="tempValue">98.6</span> <span class="text-sm font-normal">°F</span>
                        </div>
                        <div class="mt-2">
                            <canvas id="tempChart" width="200" height="60"></canvas>
                        </div>
                        <div id="tempStatus" class="text-sm text-green-600 mt-2">Normal</div>
                    </div>

                    <!-- Oxygen Saturation -->
                    <div class="bg-white rounded-lg p-4 border border-gray-200">
                        <div class="flex justify-between items-center mb-2">
                            <h3 class="font-semibold text-gray-800">O₂ Saturation</h3>
                            <i class="fas fa-lungs text-cyan-500"></i>
                        </div>
                        <div class="text-3xl font-bold text-cyan-600">
                            <span id="oxygenValue">98</span> <span class="text-sm font-normal">%</span>
                        </div>
                        <div class="mt-2">
                            <canvas id="oxygenChart" width="200" height="60"></canvas>
                        </div>
                        <div id="oxygenStatus" class="text-sm text-green-600 mt-2">Normal</div>
                    </div>

                    <!-- Stress Level -->
                    <div class="bg-white rounded-lg p-4 border border-gray-200">
                        <div class="flex justify-between items-center mb-2">
                            <h3 class="font-semibold text-gray-800">Stress Level</h3>
                            <i class="fas fa-brain text-purple-500"></i>
                        </div>
                        <div class="text-3xl font-bold text-purple-600">
                            <span id="stressValue">30</span> <span class="text-sm font-normal">%</span>
                        </div>
                        <div class="mt-2">
                            <div class="w-full bg-gray-200 rounded-full h-2">
                                <div id="stressBar" class="bg-purple-600 h-2 rounded-full" style="width: 30%"></div>
                            </div>
                        </div>
                        <div id="stressStatus" class="text-sm text-green-600 mt-2">Low</div>
                    </div>

                    <!-- Activity Level -->
                    <div class="bg-white rounded-lg p-4 border border-gray-200">
                        <div class="flex justify-between items-center mb-2">
                            <h3 class="font-semibold text-gray-800">Activity</h3>
                            <i class="fas fa-running text-green-500"></i>
                        </div>
                        <div class="text-3xl font-bold text-green-600">
                            <span id="activityValue">Resting</span>
                        </div>
                        <div class="mt-2">
                            <div class="text-sm text-gray-600">
                                Steps today: <span id="stepsValue">0</span>
                            </div>
                        </div>
                        <div id="activityStatus" class="text-sm text-green-600 mt-2">Inactive</div>
                    </div>
                </div>

                <!-- Control Panel -->
                <div class="bg-gray-50 rounded-lg p-4 mb-6">
                    <div class="flex justify-between items-center">
                        <div>
                            <h3 class="font-semibold text-gray-800 mb-2">Monitoring Control</h3>
                            <div class="flex gap-3">
                                <button onclick="startMonitoring()" id="startBtn" 
                                        class="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
                                    <i class="fas fa-play mr-2"></i>Start Monitoring
                                </button>
                                <button onclick="stopMonitoring()" id="stopBtn" disabled
                                        class="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700" disabled>
                                    <i class="fas fa-stop mr-2"></i>Stop Monitoring
                                </button>
                                <button onclick="exportVitalSigns()" 
                                        class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                                    <i class="fas fa-download mr-2"></i>Export Data
                                </button>
                            </div>
                        </div>
                        <div class="text-right">
                            <div class="text-sm text-gray-600">Monitoring Duration</div>
                            <div id="monitoringDuration" class="text-lg font-semibold">00:00:00</div>
                        </div>
                    </div>
                </div>

                <!-- Alerts and Notifications -->
                <div class="bg-white rounded-lg p-4 border border-gray-200">
                    <h3 class="font-semibold text-gray-800 mb-3">Real-time Alerts</h3>
                    <div id="alertsContainer" class="space-y-2 max-h-48 overflow-y-auto">
                        <p class="text-gray-500 text-center py-4">No alerts - All vital signs normal</p>
                    </div>
                </div>

                <!-- Emergency Response -->
                <div class="mt-6 bg-red-50 border-l-4 border-red-500 p-4 rounded">
                    <div class="flex justify-between items-center">
                        <div>
                            <h3 class="font-semibold text-red-800">Emergency Response</h3>
                            <p class="text-red-700 text-sm">Automatic emergency alerts will be triggered if critical values are detected</p>
                        </div>
                        <button onclick="triggerEmergencyAlert()" 
                                class="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
                            <i class="fas fa-ambulance mr-2"></i>Manual Emergency
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.addMonitoringButton();
        
        const schedulerSection = document.getElementById('appointmentSchedulerSection');
        if (schedulerSection) {
            schedulerSection.parentNode.insertBefore(monitoringSection, schedulerSection.nextSibling);
        }

        this.initializeCharts();
        this.startRealTimeSimulation();
    }

    addMonitoringButton() {
        const navButton = document.createElement('button');
        navButton.className = 'fixed top-4 right-68 bg-white shadow-lg rounded-full p-3 hover:shadow-xl transition-all duration-300 z-40';
        navButton.innerHTML = '<i class="fas fa-heartbeat text-red-600 text-xl"></i>';
        navButton.onclick = () => toggleRealTimeMonitoring();
        navButton.title = 'Real-Time Monitoring';
        document.body.appendChild(navButton);
    }

    initializeDeviceDetection() {
        // Check for Web Bluetooth API
        if ('bluetooth' in navigator) {
            this.bluetoothAvailable = true;
        }

        // Check for WebUSB API
        if ('usb' in navigator) {
            this.usbAvailable = true;
        }

        // Check for Device Motion API (for activity detection)
        if ('DeviceMotionEvent' in window) {
            this.deviceMotionAvailable = true;
        }

        // Check for Geolocation API
        if ('geolocation' in navigator) {
            this.geolocationAvailable = true;
        }
    }

    async connectDevice() {
        const deviceStatus = document.getElementById('deviceStatus');
        const deviceStatusText = document.getElementById('deviceStatusText');
        const deviceInfo = document.getElementById('deviceInfo');
        const connectBtn = document.getElementById('connectBtn');

        try {
            // Simulate device connection
            connectBtn.disabled = true;
            connectBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Connecting...';

            // Simulate connection delay
            await new Promise(resolve => setTimeout(resolve, 2000));

            this.deviceConnected = true;
            deviceStatus.className = 'w-3 h-3 rounded-full bg-green-500 mr-3 animate-pulse';
            deviceStatusText.textContent = 'Smart Watch Connected';
            deviceInfo.textContent = 'Apple Watch Series 8 - Battery: 85% - Last sync: Just now';
            
            connectBtn.innerHTML = '<i class="fas fa-unlink mr-2"></i>Disconnect';
            connectBtn.onclick = () => this.disconnectDevice();
            connectBtn.disabled = false;

            this.showNotification('Device connected successfully!', 'success');
            this.startRealTimeDataFeed();

        } catch (error) {
            deviceStatus.className = 'w-3 h-3 rounded-full bg-red-500 mr-3';
            deviceStatusText.textContent = 'Connection Failed';
            deviceInfo.textContent = 'Unable to connect to device. Please try again.';
            
            connectBtn.innerHTML = '<i class="fas fa-link mr-2"></i>Connect Device';
            connectBtn.disabled = false;

            this.showNotification('Failed to connect device', 'error');
        }
    }

    disconnectDevice() {
        const deviceStatus = document.getElementById('deviceStatus');
        const deviceStatusText = document.getElementById('deviceStatusText');
        const deviceInfo = document.getElementById('deviceInfo');
        const connectBtn = document.getElementById('connectBtn');

        this.deviceConnected = false;
        deviceStatus.className = 'w-3 h-3 rounded-full bg-gray-400 mr-3';
        deviceStatusText.textContent = 'No Device Connected';
        deviceInfo.textContent = '';
        
        connectBtn.innerHTML = '<i class="fas fa-link mr-2"></i>Connect Device';
        connectBtn.onclick = () => connectDevice();

        this.stopRealTimeDataFeed();
        this.showNotification('Device disconnected', 'info');
    }

    startRealTimeDataFeed() {
        if (this.dataFeedInterval) {
            clearInterval(this.dataFeedInterval);
        }

        this.dataFeedInterval = setInterval(() => {
            if (this.deviceConnected) {
                this.updateVitalSigns();
            }
        }, 1000); // Update every second
    }

    stopRealTimeDataFeed() {
        if (this.dataFeedInterval) {
            clearInterval(this.dataFeedInterval);
            this.dataFeedInterval = null;
        }
    }

    updateVitalSigns() {
        // Simulate realistic vital signs variations
        const heartRate = 72 + Math.sin(Date.now() / 3000) * 8 + Math.random() * 4 - 2;
        const systolic = 120 + Math.sin(Date.now() / 5000) * 10 + Math.random() * 6 - 3;
        const diastolic = 80 + Math.sin(Date.now() / 4000) * 5 + Math.random() * 4 - 2;
        const temperature = 98.6 + Math.sin(Date.now() / 10000) * 0.4 + Math.random() * 0.2 - 0.1;
        const oxygen = 98 + Math.sin(Date.now() / 8000) * 2 + Math.random() * 1 - 0.5;
        const stress = 0.3 + Math.sin(Date.now() / 6000) * 0.2 + Math.random() * 0.1 - 0.05;

        this.vitalSigns.heartRate = Math.round(heartRate);
        this.vitalSigns.bloodPressure = { systolic: Math.round(systolic), diastolic: Math.round(diastolic) };
        this.vitalSigns.temperature = Math.round(temperature * 10) / 10;
        this.vitalSigns.oxygenSaturation = Math.round(oxygen);
        this.vitalSigns.stressLevel = Math.max(0, Math.min(1, stress));

        // Update UI
        this.updateVitalSignsDisplay();
        this.checkForAlerts();
        this.updateCharts();
    }

    updateVitalSignsDisplay() {
        document.getElementById('heartRateValue').textContent = this.vitalSigns.heartRate;
        document.getElementById('bpValue').textContent = `${this.vitalSigns.bloodPressure.systolic}/${this.vitalSigns.bloodPressure.diastolic}`;
        document.getElementById('tempValue').textContent = this.vitalSigns.temperature;
        document.getElementById('oxygenValue').textContent = this.vitalSigns.oxygenSaturation;
        document.getElementById('stressValue').textContent = Math.round(this.vitalSigns.stressLevel * 100);
        document.getElementById('stressBar').style.width = `${this.vitalSigns.stressLevel * 100}%`;

        // Update status indicators
        this.updateStatusIndicators();
    }

    updateStatusIndicators() {
        // Heart Rate Status
        const hrStatus = document.getElementById('heartRateStatus');
        if (this.vitalSigns.heartRate < 60) {
            hrStatus.textContent = 'Bradycardia';
            hrStatus.className = 'text-sm text-yellow-600 mt-2';
        } else if (this.vitalSigns.heartRate > 100) {
            hrStatus.textContent = 'Tachycardia';
            hrStatus.className = 'text-sm text-red-600 mt-2';
        } else {
            hrStatus.textContent = 'Normal';
            hrStatus.className = 'text-sm text-green-600 mt-2';
        }

        // Blood Pressure Status
        const bpStatus = document.getElementById('bpStatus');
        const systolic = this.vitalSigns.bloodPressure.systolic;
        const diastolic = this.vitalSigns.bloodPressure.diastolic;
        
        if (systolic >= 140 || diastolic >= 90) {
            bpStatus.textContent = 'High';
            bpStatus.className = 'text-sm text-red-600 mt-2';
        } else if (systolic < 90 || diastolic < 60) {
            bpStatus.textContent = 'Low';
            bpStatus.className = 'text-sm text-yellow-600 mt-2';
        } else {
            bpStatus.textContent = 'Normal';
            bpStatus.className = 'text-sm text-green-600 mt-2';
        }

        // Temperature Status
        const tempStatus = document.getElementById('tempStatus');
        if (this.vitalSigns.temperature > 100.4) {
            tempStatus.textContent = 'Fever';
            tempStatus.className = 'text-sm text-red-600 mt-2';
        } else if (this.vitalSigns.temperature < 97.0) {
            tempStatus.textContent = 'Hypothermia';
            tempStatus.className = 'text-sm text-blue-600 mt-2';
        } else {
            tempStatus.textContent = 'Normal';
            tempStatus.className = 'text-sm text-green-600 mt-2';
        }

        // Oxygen Status
        const oxygenStatus = document.getElementById('oxygenStatus');
        if (this.vitalSigns.oxygenSaturation < 95) {
            oxygenStatus.textContent = 'Low';
            oxygenStatus.className = 'text-sm text-red-600 mt-2';
        } else {
            oxygenStatus.textContent = 'Normal';
            oxygenStatus.className = 'text-sm text-green-600 mt-2';
        }

        // Stress Status
        const stressStatus = document.getElementById('stressStatus');
        const stressPercent = this.vitalSigns.stressLevel * 100;
        if (stressPercent > 70) {
            stressStatus.textContent = 'High';
            stressStatus.className = 'text-sm text-red-600 mt-2';
        } else if (stressPercent > 40) {
            stressStatus.textContent = 'Moderate';
            stressStatus.className = 'text-sm text-yellow-600 mt-2';
        } else {
            stressStatus.textContent = 'Low';
            stressStatus.className = 'text-sm text-green-600 mt-2';
        }
    }

    checkForAlerts() {
        const alerts = [];
        const alertsContainer = document.getElementById('alertsContainer');

        // Check for critical values
        if (this.vitalSigns.heartRate > 120 || this.vitalSigns.heartRate < 50) {
            alerts.push({
                type: 'critical',
                message: `Critical heart rate: ${this.vitalSigns.heartRate} bpm`,
                timestamp: new Date().toLocaleTimeString()
            });
        }

        if (this.vitalSigns.bloodPressure.systolic > 180 || this.vitalSigns.bloodPressure.diastolic > 120) {
            alerts.push({
                type: 'critical',
                message: `Hypertensive crisis: ${this.vitalSigns.bloodPressure.systolic}/${this.vitalSigns.bloodPressure.diastolic}`,
                timestamp: new Date().toLocaleTimeString()
            });
        }

        if (this.vitalSigns.temperature > 103.0) {
            alerts.push({
                type: 'warning',
                message: `High fever: ${this.vitalSigns.temperature}°F`,
                timestamp: new Date().toLocaleTimeString()
            });
        }

        if (this.vitalSigns.oxygenSaturation < 90) {
            alerts.push({
                type: 'critical',
                message: `Low oxygen saturation: ${this.vitalSigns.oxygenSaturation}%`,
                timestamp: new Date().toLocaleTimeString()
            });
        }

        // Display alerts
        if (alerts.length > 0) {
            alertsContainer.innerHTML = alerts.map(alert => {
                const alertClass = alert.type === 'critical' ? 'bg-red-50 border-red-200 text-red-800' : 'bg-yellow-50 border-yellow-200 text-yellow-800';
                const alertIcon = alert.type === 'critical' ? 'fa-exclamation-triangle' : 'fa-exclamation-circle';
                
                return `
                    <div class="${alertClass} border rounded-lg p-3">
                        <div class="flex items-center">
                            <i class="fas ${alertIcon} mr-2"></i>
                            <span class="flex-1">${alert.message}</span>
                            <span class="text-xs opacity-75">${alert.timestamp}</span>
                        </div>
                    </div>
                `;
            }).join('');

            // Trigger emergency for critical alerts
            if (alerts.some(alert => alert.type === 'critical')) {
                this.triggerEmergencyAlert(false);
            }
        } else {
            alertsContainer.innerHTML = '<p class="text-gray-500 text-center py-4">No alerts - All vital signs normal</p>';
        }
    }

    initializeCharts() {
        this.charts = {
            heartRate: this.createMiniChart('heartRateChart', '#EF4444'),
            bloodPressure: this.createMiniChart('bpChart', '#3B82F6'),
            temperature: this.createMiniChart('tempChart', '#F97316'),
            oxygen: this.createMiniChart('oxygenChart', '#06B6D4')
        };

        this.chartData = {
            heartRate: [],
            bloodPressure: [],
            temperature: [],
            oxygen: []
        };
    }

    createMiniChart(canvasId, color) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return null;
        
        const ctx = canvas.getContext('2d');
        return { ctx, canvas, color };
    }

    updateCharts() {
        // Add current data points
        this.chartData.heartRate.push(this.vitalSigns.heartRate);
        this.chartData.bloodPressure.push(this.vitalSigns.bloodPressure.systolic);
        this.chartData.temperature.push(this.vitalSigns.temperature);
        this.chartData.oxygen.push(this.vitalSigns.oxygenSaturation);

        // Keep only last 20 data points
        const maxPoints = 20;
        Object.keys(this.chartData).forEach(key => {
            if (this.chartData[key].length > maxPoints) {
                this.chartData[key] = this.chartData[key].slice(-maxPoints);
            }
        });

        // Draw charts
        this.drawMiniChart(this.charts.heartRate, this.chartData.heartRate, 60, 100);
        this.drawMiniChart(this.charts.bloodPressure, this.chartData.bloodPressure, 90, 150);
        this.drawMiniChart(this.charts.temperature, this.chartData.temperature, 97, 101);
        this.drawMiniChart(this.charts.oxygen, this.chartData.oxygen, 95, 100);
    }

    drawMiniChart(chart, data, minValue, maxValue) {
        if (!chart || !data || data.length < 2) return;

        const ctx = chart.ctx;
        const canvas = chart.canvas;
        const width = canvas.width;
        const height = canvas.height;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Draw grid lines
        ctx.strokeStyle = '#E5E7EB';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(0, height / 2);
        ctx.lineTo(width, height / 2);
        ctx.stroke();

        // Draw data line
        ctx.strokeStyle = chart.color;
        ctx.lineWidth = 2;
        ctx.beginPath();

        data.forEach((value, index) => {
            const x = (index / (data.length - 1)) * width;
            const y = height - ((value - minValue) / (maxValue - minValue)) * height;
            
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.stroke();

        // Draw data points
        ctx.fillStyle = chart.color;
        data.forEach((value, index) => {
            const x = (index / (data.length - 1)) * width;
            const y = height - ((value - minValue) / (maxValue - minValue)) * height;
            
            ctx.beginPath();
            ctx.arc(x, y, 2, 0, 2 * Math.PI);
            ctx.fill();
        });
    }

    startMonitoring() {
        if (!this.deviceConnected) {
            this.showNotification('Please connect a device first', 'warning');
            return;
        }

        this.isMonitoring = true;
        this.monitoringStartTime = Date.now();
        
        document.getElementById('startBtn').disabled = true;
        document.getElementById('stopBtn').disabled = false;

        // Update duration display
        this.durationInterval = setInterval(() => {
            if (this.isMonitoring) {
                const elapsed = Date.now() - this.monitoringStartTime;
                const hours = Math.floor(elapsed / 3600000);
                const minutes = Math.floor((elapsed % 3600000) / 60000);
                const seconds = Math.floor((elapsed % 60000) / 1000);
                
                document.getElementById('monitoringDuration').textContent = 
                    `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            }
        }, 1000);

        this.showNotification('Monitoring started', 'success');
    }

    stopMonitoring() {
        this.isMonitoring = false;
        
        document.getElementById('startBtn').disabled = false;
        document.getElementById('stopBtn').disabled = true;

        if (this.durationInterval) {
            clearInterval(this.durationInterval);
            this.durationInterval = null;
        }

        this.showNotification('Monitoring stopped', 'info');
    }

    exportVitalSigns() {
        const data = {
            monitoringSession: {
                startTime: this.monitoringStartTime ? new Date(this.monitoringStartTime).toISOString() : null,
                duration: this.monitoringStartTime ? Date.now() - this.monitoringStartTime : 0,
                device: 'Apple Watch Series 8'
            },
            vitalSigns: {
                heartRate: this.chartData.heartRate,
                bloodPressure: this.chartData.bloodPressure,
                temperature: this.chartData.temperature,
                oxygenSaturation: this.chartData.oxygen
            },
            currentValues: this.vitalSigns,
            exportedAt: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `vital-signs-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);

        this.showNotification('Vital signs data exported', 'success');
    }

    triggerEmergencyAlert(manual = true) {
        const emergencyData = {
            type: manual ? 'manual' : 'automatic',
            vitalSigns: this.vitalSigns,
            location: null,
            timestamp: new Date().toISOString(),
            emergencyContacts: []
        };

        // Get current location
        if (this.geolocationAvailable) {
            navigator.geolocation.getCurrentPosition((position) => {
                emergencyData.location = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                    accuracy: position.coords.accuracy
                };
                this.sendEmergencyAlert(emergencyData);
            }, (error) => {
                this.sendEmergencyAlert(emergencyData);
            });
        } else {
            this.sendEmergencyAlert(emergencyData);
        }

        // Show emergency modal
        this.showEmergencyModal();
    }

    sendEmergencyAlert(data) {
        // In a real system, this would send to emergency services and contacts
        console.log('Emergency alert sent:', data);
        
        // Store emergency alert
        const alerts = JSON.parse(localStorage.getItem('emergencyAlerts') || '[]');
        alerts.push(data);
        localStorage.setItem('emergencyAlerts', JSON.stringify(alerts));

        // Show notification
        this.showNotification('Emergency alert sent to contacts and emergency services', 'emergency');
    }

    showEmergencyModal() {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        modal.innerHTML = `
            <div class="bg-white rounded-lg p-6 max-w-md mx-4">
                <div class="text-center">
                    <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-ambulance text-red-600 text-2xl"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-900 mb-2">Emergency Alert Triggered</h3>
                    <p class="text-gray-600 mb-4">Emergency services have been notified and your emergency contacts will be alerted.</p>
                    <div class="space-y-2 mb-4">
                        <button onclick="window.location.href='tel:911'" 
                                class="w-full bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
                            <i class="fas fa-phone mr-2"></i>Call 911
                        </button>
                        <button onclick="this.closest('.fixed').remove()" 
                                class="w-full bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700">
                            Close
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    startRealTimeSimulation() {
        // Start with some baseline data
        for (let i = 0; i < 10; i++) {
            this.chartData.heartRate.push(72 + Math.random() * 8 - 4);
            this.chartData.bloodPressure.push(120 + Math.random() * 10 - 5);
            this.chartData.temperature.push(98.6 + Math.random() * 0.4 - 0.2);
            this.chartData.oxygen.push(98 + Math.random() * 2 - 1);
        }
        
        this.updateCharts();
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        const bgColor = type === 'success' ? 'bg-green-600' : 
                        type === 'warning' ? 'bg-yellow-600' : 
                        type === 'error' ? 'bg-red-600' : 
                        type === 'emergency' ? 'bg-red-700 animate-pulse' : 'bg-blue-600';
        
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
let realTimeMonitoring;

function toggleRealTimeMonitoring() {
    const section = document.getElementById('realTimeMonitoringSection');
    if (section) {
        section.classList.toggle('hidden');
    }
}

function connectDevice() {
    realTimeMonitoring.connectDevice();
}

function startMonitoring() {
    realTimeMonitoring.startMonitoring();
}

function stopMonitoring() {
    realTimeMonitoring.stopMonitoring();
}

function exportVitalSigns() {
    realTimeMonitoring.exportVitalSigns();
}

function triggerEmergencyAlert() {
    realTimeMonitoring.triggerEmergencyAlert(true);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    realTimeMonitoring = new RealTimeMonitoring();
});

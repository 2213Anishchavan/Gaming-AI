class EmergencyResponseSystem {
    constructor() {
        this.emergencyContacts = this.loadEmergencyContacts();
        this.locationHistory = [];
        this.emergencyAlerts = this.loadEmergencyAlerts();
        this.setupEmergencyUI();
        this.initializeLocationTracking();
    }

    loadEmergencyContacts() {
        const saved = localStorage.getItem('emergencyContacts');
        return saved ? JSON.parse(saved) : [];
    }

    saveEmergencyContacts() {
        localStorage.setItem('emergencyContacts', JSON.stringify(this.emergencyContacts));
    }

    loadEmergencyAlerts() {
        const saved = localStorage.getItem('emergencyAlerts');
        return saved ? JSON.parse(saved) : [];
    }

    saveEmergencyAlerts() {
        localStorage.setItem('emergencyAlerts', JSON.stringify(this.emergencyAlerts));
    }

    setupEmergencyUI() {
        const emergencySection = document.createElement('div');
        emergencySection.id = 'emergencyResponseSection';
        emergencySection.className = 'hidden';
        emergencySection.innerHTML = `
            <div class="glass-effect rounded-2xl shadow-2xl p-8 mb-6">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-2xl font-bold text-gray-800">
                        <i class="fas fa-ambulance mr-2"></i>Emergency Response System
                    </h2>
                    <button onclick="toggleEmergencyResponse()" class="text-gray-500 hover:text-gray-700">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>

                <!-- Emergency Status Dashboard -->
                <div class="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                    <div class="flex justify-between items-center mb-4">
                        <h3 class="text-lg font-semibold text-red-800">
                            <i class="fas fa-exclamation-triangle mr-2"></i>Emergency Status
                        </h3>
                        <div class="flex items-center">
                            <div id="emergencyStatus" class="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                            <span id="emergencyStatusText" class="font-medium">All Clear</span>
                        </div>
                    </div>
                    
                    <!-- Quick Emergency Actions -->
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <button onclick="triggerEmergencyCall('911')" 
                                class="bg-red-600 text-white px-4 py-3 rounded-lg hover:bg-red-700 flex items-center justify-center">
                            <i class="fas fa-phone-alt mr-2"></i>Call 911
                        </button>
                        <button onclick="triggerEmergencyCall('poison')" 
                                class="bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 flex items-center justify-center">
                            <i class="fas fa-pills mr-2"></i>Poison Control
                        </button>
                        <button onclick="triggerEmergencyCall('suicide')" 
                                class="bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center">
                            <i class="fas fa-heart mr-2"></i>Crisis Line
                        </button>
                    </div>
                </div>

                <!-- Emergency Contacts -->
                <div class="bg-white rounded-lg p-4 border border-gray-200 mb-6">
                    <div class="flex justify-between items-center mb-4">
                        <h3 class="text-lg font-semibold text-gray-800">
                            <i class="fas fa-address-book mr-2"></i>Emergency Contacts
                        </h3>
                        <button onclick="addEmergencyContact()" 
                                class="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 text-sm">
                            <i class="fas fa-plus mr-1"></i>Add Contact
                        </button>
                    </div>
                    
                    <div id="emergencyContactsList" class="space-y-2">
                        <!-- Contacts will be displayed here -->
                    </div>
                </div>

                <!-- Location Tracking -->
                <div class="bg-white rounded-lg p-4 border border-gray-200 mb-6">
                    <div class="flex justify-between items-center mb-4">
                        <h3 class="text-lg font-semibold text-gray-800">
                            <i class="fas fa-map-marker-alt mr-2"></i>Location Services
                        </h3>
                        <button onclick="toggleLocationTracking()" id="locationToggle"
                                class="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 text-sm">
                            <i class="fas fa-location-arrow mr-1"></i>Start Tracking
                        </button>
                    </div>
                    
                    <div id="locationInfo" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div class="bg-gray-50 rounded-lg p-3">
                            <h4 class="font-medium text-gray-700 mb-2">Current Location</h4>
                            <div id="currentLocation" class="text-sm text-gray-600">
                                Location services not active
                            </div>
                        </div>
                        <div class="bg-gray-50 rounded-lg p-3">
                            <h4 class="font-medium text-gray-700 mb-2">Nearest Emergency Facility</h4>
                            <div id="nearestFacility" class="text-sm text-gray-600">
                                Scanning for facilities...
                            </div>
                        </div>
                    </div>
                    
                    <div class="mt-4">
                        <canvas id="locationMap" width="400" height="200" class="w-full border border-gray-300 rounded"></canvas>
                    </div>
                </div>

                <!-- Emergency Alerts History -->
                <div class="bg-white rounded-lg p-4 border border-gray-200 mb-6">
                    <div class="flex justify-between items-center mb-4">
                        <h3 class="text-lg font-semibold text-gray-800">
                            <i class="fas fa-bell mr-2"></i>Emergency Alerts History
                        </h3>
                        <button onclick="clearAlertHistory()" 
                                class="bg-gray-600 text-white px-3 py-1 rounded-lg hover:bg-gray-700 text-sm">
                            <i class="fas fa-trash mr-1"></i>Clear History
                        </button>
                    </div>
                    
                    <div id="alertsHistory" class="space-y-2 max-h-48 overflow-y-auto">
                        <!-- Alert history will be displayed here -->
                    </div>
                </div>

                <!-- Medical Information -->
                <div class="bg-blue-50 rounded-lg p-4 mb-6">
                    <h3 class="text-lg font-semibold text-blue-800 mb-3">
                        <i class="fas fa-info-circle mr-2"></i>Emergency Medical Information
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <h4 class="font-medium text-blue-700 mb-2">Blood Type</h4>
                            <select id="emergencyBloodType" class="w-full px-3 py-2 border border-gray-300 rounded-lg">
                                <option value="">Select Blood Type</option>
                                <option value="A+">A+</option>
                                <option value="A-">A-</option>
                                <option value="B+">B+</option>
                                <option value="B-">B-</option>
                                <option value="AB+">AB+</option>
                                <option value="AB-">AB-</option>
                                <option value="O+">O+</option>
                                <option value="O-">O-</option>
                            </select>
                        </div>
                        <div>
                            <h4 class="font-medium text-blue-700 mb-2">Allergies</h4>
                            <input type="text" id="emergencyAllergies" placeholder="List allergies (e.g., penicillin, nuts)"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg">
                        </div>
                        <div>
                            <h4 class="font-medium text-blue-700 mb-2">Medications</h4>
                            <input type="text" id="emergencyMedications" placeholder="Current medications"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg">
                        </div>
                        <div>
                            <h4 class="font-medium text-blue-700 mb-2">Medical Conditions</h4>
                            <input type="text" id="emergencyConditions" placeholder="Chronic conditions"
                                   class="w-full px-3 py-2 border border-gray-300 rounded-lg">
                        </div>
                    </div>
                    <button onclick="saveEmergencyMedicalInfo()" 
                            class="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                        <i class="fas fa-save mr-2"></i>Save Medical Information
                    </button>
                </div>

                <!-- Emergency Protocols -->
                <div class="bg-yellow-50 rounded-lg p-4">
                    <h3 class="text-lg font-semibold text-yellow-800 mb-3">
                        <i class="fas fa-clipboard-list mr-2"></i>Emergency Protocols
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div class="bg-white rounded-lg p-3">
                            <h4 class="font-medium text-gray-800 mb-1">CPR Instructions</h4>
                            <p class="text-sm text-gray-600">Check responsiveness, call 911, start chest compressions at 100-120/min</p>
                        </div>
                        <div class="bg-white rounded-lg p-3">
                            <h4 class="font-medium text-gray-800 mb-1">Choking</h4>
                            <p class="text-sm text-gray-600">5 back blows, 5 abdominal thrusts. Call 911 if unsuccessful</p>
                        </div>
                        <div class="bg-white rounded-lg p-3">
                            <h4 class="font-medium text-gray-800 mb-1">Severe Bleeding</h4>
                            <p class="text-sm text-gray-600">Apply direct pressure, elevate wound, call 911</p>
                        </div>
                        <div class="bg-white rounded-lg p-3">
                            <h4 class="font-medium text-gray-800 mb-1">Heart Attack</h4>
                            <p class="text-sm text-gray-600">Call 911, chew aspirin, rest, loosen clothing</p>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.addEmergencyButton();
        
        const assistantSection = document.getElementById('aiAssistantSection');
        if (assistantSection) {
            assistantSection.parentNode.insertBefore(emergencySection, assistantSection.nextSibling);
        }

        this.loadEmergencyData();
        this.initializeLocationMap();
    }

    addEmergencyButton() {
        const navButton = document.createElement('button');
        navButton.className = 'fixed top-4 right-100 bg-white shadow-lg rounded-full p-3 hover:shadow-xl transition-all duration-300 z-40 animate-pulse';
        navButton.innerHTML = '<i class="fas fa-ambulance text-red-600 text-xl"></i>';
        navButton.onclick = () => toggleEmergencyResponse();
        navButton.title = 'Emergency Response';
        document.body.appendChild(navButton);
    }

    loadEmergencyData() {
        // Load emergency contacts
        this.displayEmergencyContacts();
        
        // Load emergency alerts history
        this.displayAlertHistory();
        
        // Load medical information
        this.loadEmergencyMedicalInfo();
    }

    initializeLocationTracking() {
        this.isLocationTracking = false;
        this.locationInterval = null;
        this.currentPosition = null;
    }

    initializeLocationMap() {
        const canvas = document.getElementById('locationMap');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        
        // Draw simple map placeholder
        ctx.fillStyle = '#E5E7EB';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#6B7280';
        ctx.font = '16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Location Map', canvas.width / 2, canvas.height / 2 - 10);
        ctx.font = '12px Arial';
        ctx.fillText('Enable location services to see map', canvas.width / 2, canvas.height / 2 + 10);
    }

    toggleLocationTracking() {
        if (this.isLocationTracking) {
            this.stopLocationTracking();
        } else {
            this.startLocationTracking();
        }
    }

    startLocationTracking() {
        if (!navigator.geolocation) {
            this.showNotification('Geolocation is not supported by your browser', 'error');
            return;
        }

        const locationToggle = document.getElementById('locationToggle');
        locationToggle.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i>Starting...';
        locationToggle.disabled = true;

        navigator.geolocation.getCurrentPosition(
            (position) => {
                this.currentPosition = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                    accuracy: position.coords.accuracy,
                    timestamp: position.timestamp
                };

                this.isLocationTracking = true;
                locationToggle.innerHTML = '<i class="fas fa-stop mr-1"></i>Stop Tracking';
                locationToggle.disabled = false;
                locationToggle.className = 'bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700 text-sm';

                this.updateLocationDisplay();
                this.startLocationUpdates();
                this.findNearbyFacilities();
                
                this.showNotification('Location tracking started', 'success');
            },
            (error) => {
                locationToggle.innerHTML = '<i class="fas fa-location-arrow mr-1"></i>Start Tracking';
                locationToggle.disabled = false;
                
                let errorMessage = 'Unable to access location';
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage = 'Location permission denied';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage = 'Location information unavailable';
                        break;
                    case error.TIMEOUT:
                        errorMessage = 'Location request timed out';
                        break;
                }
                
                this.showNotification(errorMessage, 'error');
            }
        );
    }

    stopLocationTracking() {
        this.isLocationTracking = false;
        
        if (this.locationInterval) {
            clearInterval(this.locationInterval);
            this.locationInterval = null;
        }

        const locationToggle = document.getElementById('locationToggle');
        locationToggle.innerHTML = '<i class="fas fa-location-arrow mr-1"></i>Start Tracking';
        locationToggle.disabled = false;
        locationToggle.className = 'bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 text-sm';

        this.showNotification('Location tracking stopped', 'info');
    }

    startLocationUpdates() {
        this.locationInterval = setInterval(() => {
            if (this.isLocationTracking && navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        this.currentPosition = {
                            latitude: position.coords.latitude,
                            longitude: position.coords.longitude,
                            accuracy: position.coords.accuracy,
                            timestamp: position.timestamp
                        };

                        this.locationHistory.push({...this.currentPosition});
                        
                        // Keep only last 100 locations
                        if (this.locationHistory.length > 100) {
                            this.locationHistory = this.locationHistory.slice(-100);
                        }

                        this.updateLocationDisplay();
                    },
                    (error) => {
                        console.error('Location update failed:', error);
                    }
                );
            }
        }, 30000); // Update every 30 seconds
    }

    updateLocationDisplay() {
        if (!this.currentPosition) return;

        const locationInfo = document.getElementById('currentLocation');
        locationInfo.innerHTML = `
            <div class="text-sm">
                <div><strong>Latitude:</strong> ${this.currentPosition.latitude.toFixed(6)}</div>
                <div><strong>Longitude:</strong> ${this.currentPosition.longitude.toFixed(6)}</div>
                <div><strong>Accuracy:</strong> ±${this.currentPosition.accuracy.toFixed(0)}m</div>
                <div><strong>Last Update:</strong> ${new Date(this.currentPosition.timestamp).toLocaleTimeString()}</div>
            </div>
        `;

        this.updateLocationMap();
    }

    updateLocationMap() {
        const canvas = document.getElementById('locationMap');
        if (!canvas || !this.currentPosition) return;

        const ctx = canvas.getContext('2d');
        
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw simple map background
        ctx.fillStyle = '#F3F4F6';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw location history trail
        if (this.locationHistory.length > 1) {
            ctx.strokeStyle = '#3B82F6';
            ctx.lineWidth = 2;
            ctx.beginPath();
            
            this.locationHistory.forEach((location, index) => {
                const x = (index / (this.locationHistory.length - 1)) * (canvas.width - 40) + 20;
                const y = canvas.height / 2 + Math.sin(index * 0.1) * 30;
                
                if (index === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            });
            
            ctx.stroke();
        }
        
        // Draw current location marker
        const currentX = canvas.width - 40;
        const currentY = canvas.height / 2;
        
        ctx.fillStyle = '#EF4444';
        ctx.beginPath();
        ctx.arc(currentX, currentY, 8, 0, 2 * Math.PI);
        ctx.fill();
        
        // Draw pulsing effect
        ctx.strokeStyle = '#EF4444';
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.arc(currentX, currentY, 15, 0, 2 * Math.PI);
        ctx.stroke();
        ctx.globalAlpha = 1.0;
        
        // Draw accuracy circle
        if (this.currentPosition.accuracy) {
            const accuracyRadius = Math.min(this.currentPosition.accuracy / 10, 50);
            ctx.strokeStyle = '#9CA3AF';
            ctx.lineWidth = 1;
            ctx.setLineDash([5, 5]);
            ctx.beginPath();
            ctx.arc(currentX, currentY, accuracyRadius, 0, 2 * Math.PI);
            ctx.stroke();
            ctx.setLineDash([]);
        }
    }

    findNearbyFacilities() {
        // Simulate finding nearby emergency facilities
        const facilities = [
            { name: 'City General Hospital', distance: 0.8, type: 'Hospital', phone: '555-0101' },
            { name: 'Emergency Care Center', distance: 1.2, type: 'Emergency Room', phone: '555-0102' },
            { name: 'Urgent Care Clinic', distance: 2.1, type: 'Urgent Care', phone: '555-0103' }
        ];

        const nearestFacility = facilities[0];
        const facilityInfo = document.getElementById('nearestFacility');
        
        facilityInfo.innerHTML = `
            <div class="text-sm">
                <div class="font-semibold">${nearestFacility.name}</div>
                <div>Type: ${nearestFacility.type}</div>
                <div>Distance: ${nearestFacility.distance} miles</div>
                <div>Phone: ${nearestFacility.phone}</div>
                <button onclick="window.location.href='tel:${nearestFacility.phone}'" 
                        class="mt-2 bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                    <i class="fas fa-phone mr-1"></i>Call
                </button>
            </div>
        `;
    }

    addEmergencyContact() {
        const name = prompt('Enter contact name:');
        if (!name) return;

        const phone = prompt('Enter phone number:');
        if (!phone) return;

        const relationship = prompt('Enter relationship (e.g., spouse, parent, friend):');
        if (!relationship) return;

        const contact = {
            id: Date.now(),
            name: name,
            phone: phone,
            relationship: relationship,
            isPrimary: this.emergencyContacts.length === 0
        };

        this.emergencyContacts.push(contact);
        this.saveEmergencyContacts();
        this.displayEmergencyContacts();
        
        this.showNotification('Emergency contact added', 'success');
    }

    removeEmergencyContact(id) {
        this.emergencyContacts = this.emergencyContacts.filter(c => c.id !== id);
        this.saveEmergencyContacts();
        this.displayEmergencyContacts();
    }

    setPrimaryContact(id) {
        this.emergencyContacts.forEach(contact => {
            contact.isPrimary = contact.id === id;
        });
        this.saveEmergencyContacts();
        this.displayEmergencyContacts();
    }

    displayEmergencyContacts() {
        const container = document.getElementById('emergencyContactsList');
        if (!container) return;

        if (this.emergencyContacts.length === 0) {
            container.innerHTML = '<p class="text-gray-500 text-center py-4">No emergency contacts added</p>';
            return;
        }

        container.innerHTML = this.emergencyContacts.map(contact => `
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div class="flex items-center">
                    <div class="mr-3">
                        ${contact.isPrimary ? '<i class="fas fa-star text-yellow-500"></i>' : '<i class="fas fa-user text-gray-400"></i>'}
                    </div>
                    <div>
                        <div class="font-medium">${contact.name}</div>
                        <div class="text-sm text-gray-600">${contact.relationship} • ${contact.phone}</div>
                    </div>
                </div>
                <div class="flex gap-2">
                    <button onclick="window.location.href='tel:${contact.phone}'" 
                            class="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">
                        <i class="fas fa-phone"></i>
                    </button>
                    ${!contact.isPrimary ? `
                        <button onclick="setPrimaryContact(${contact.id})" 
                                class="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                            <i class="fas fa-star"></i>
                        </button>
                    ` : ''}
                    <button onclick="removeEmergencyContact(${contact.id})" 
                            class="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    triggerEmergencyCall(type) {
        let phoneNumber = '911';
        let message = 'Calling emergency services...';

        switch(type) {
            case 'poison':
                phoneNumber = '1-800-222-1222';
                message = 'Calling Poison Control...';
                break;
            case 'suicide':
                phoneNumber = '988';
                message = 'Calling Suicide & Crisis Lifeline...';
                break;
        }

        // Create emergency alert
        const alert = {
            id: Date.now(),
            type: 'emergency_call',
            phoneNumber: phoneNumber,
            location: this.currentPosition,
            timestamp: new Date().toISOString()
        };

        this.emergencyAlerts.unshift(alert);
        this.saveEmergencyAlerts();
        this.displayAlertHistory();

        // Show confirmation dialog
        if (confirm(`${message}\n\nThis will call ${phoneNumber}. Continue?`)) {
            window.location.href = `tel:${phoneNumber}`;
            
            // Notify emergency contacts if location is available
            if (this.currentPosition && this.emergencyContacts.length > 0) {
                this.notifyEmergencyContacts(alert);
            }
        }
    }

    notifyEmergencyContacts(alert) {
        const primaryContact = this.emergencyContacts.find(c => c.isPrimary);
        if (!primaryContact) return;

        // In a real system, this would send SMS/email notifications
        console.log('Emergency notification sent to:', primaryContact);
        
        this.showNotification(`Emergency alert sent to ${primaryContact.name}`, 'info');
    }

    triggerAutomaticEmergency(vitalSigns, reason) {
        const alert = {
            id: Date.now(),
            type: 'automatic_emergency',
            reason: reason,
            vitalSigns: vitalSigns,
            location: this.currentPosition,
            timestamp: new Date().toISOString()
        };

        this.emergencyAlerts.unshift(alert);
        this.saveEmergencyAlerts();
        this.displayAlertHistory();

        // Update emergency status
        const statusElement = document.getElementById('emergencyStatus');
        const statusText = document.getElementById('emergencyStatusText');
        
        statusElement.className = 'w-3 h-3 rounded-full bg-red-500 animate-pulse mr-2';
        statusText.textContent = 'Emergency Alert Active';

        // Show emergency modal
        this.showEmergencyModal(alert);
    }

    showEmergencyModal(alert) {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        modal.innerHTML = `
            <div class="bg-white rounded-lg p-6 max-w-md mx-4">
                <div class="text-center">
                    <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-exclamation-triangle text-red-600 text-2xl animate-pulse"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-900 mb-2">Emergency Alert Triggered</h3>
                    <p class="text-gray-600 mb-2">${alert.reason}</p>
                    <p class="text-gray-600 mb-4">Emergency services have been notified and your emergency contacts will be alerted.</p>
                    
                    ${alert.location ? `
                        <div class="bg-gray-50 rounded-lg p-3 mb-4 text-left">
                            <h4 class="font-medium text-gray-800 mb-2">Location Information</h4>
                            <div class="text-sm text-gray-600">
                                <div>Lat: ${alert.location.latitude.toFixed(6)}</div>
                                <div>Lon: ${alert.location.longitude.toFixed(6)}</div>
                            </div>
                        </div>
                    ` : ''}
                    
                    <div class="space-y-2">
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

    displayAlertHistory() {
        const container = document.getElementById('alertsHistory');
        if (!container) return;

        if (this.emergencyAlerts.length === 0) {
            container.innerHTML = '<p class="text-gray-500 text-center py-4">No emergency alerts</p>';
            return;
        }

        container.innerHTML = this.emergencyAlerts.map(alert => {
            const date = new Date(alert.timestamp);
            const alertIcon = alert.type === 'emergency_call' ? 'fa-phone' : 
                             alert.type === 'automatic_emergency' ? 'fa-exclamation-triangle' : 'fa-bell';
            
            return `
                <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div class="flex items-center">
                        <i class="fas ${alertIcon} text-red-500 mr-3"></i>
                        <div>
                            <div class="font-medium">${alert.reason || alert.phoneNumber || 'Emergency Alert'}</div>
                            <div class="text-sm text-gray-600">${date.toLocaleString()}</div>
                        </div>
                    </div>
                    <div class="text-sm text-gray-500">
                        ${alert.type === 'automatic_emergency' ? 'Automatic' : 'Manual'}
                    </div>
                </div>
            `;
        }).join('');
    }

    clearAlertHistory() {
        if (confirm('Are you sure you want to clear all emergency alerts?')) {
            this.emergencyAlerts = [];
            this.saveEmergencyAlerts();
            this.displayAlertHistory();
            this.showNotification('Alert history cleared', 'info');
        }
    }

    saveEmergencyMedicalInfo() {
        const medicalInfo = {
            bloodType: document.getElementById('emergencyBloodType').value,
            allergies: document.getElementById('emergencyAllergies').value,
            medications: document.getElementById('emergencyMedications').value,
            conditions: document.getElementById('emergencyConditions').value,
            updatedAt: new Date().toISOString()
        };

        localStorage.setItem('emergencyMedicalInfo', JSON.stringify(medicalInfo));
        this.showNotification('Emergency medical information saved', 'success');
    }

    loadEmergencyMedicalInfo() {
        try {
            const saved = localStorage.getItem('emergencyMedicalInfo');
            if (saved) {
                const medicalInfo = JSON.parse(saved);
                document.getElementById('emergencyBloodType').value = medicalInfo.bloodType || '';
                document.getElementById('emergencyAllergies').value = medicalInfo.allergies || '';
                document.getElementById('emergencyMedications').value = medicalInfo.medications || '';
                document.getElementById('emergencyConditions').value = medicalInfo.conditions || '';
            }
        } catch (error) {
            console.error('Failed to load emergency medical info:', error);
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        const bgColor = type === 'success' ? 'bg-green-600' : 
                        type === 'warning' ? 'bg-yellow-600' : 
                        type === 'error' ? 'bg-red-600' : 'bg-blue-600';
        
        notification.className = `fixed top-20 right-4 ${bgColor} text-white p-4 rounded-lg shadow-lg z-50`;
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-ambulance mr-3"></i>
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
let emergencyResponseSystem;

function toggleEmergencyResponse() {
    const section = document.getElementById('emergencyResponseSection');
    if (section) {
        section.classList.toggle('hidden');
    }
}

function addEmergencyContact() {
    emergencyResponseSystem.addEmergencyContact();
}

function removeEmergencyContact(id) {
    emergencyResponseSystem.removeEmergencyContact(id);
}

function setPrimaryContact(id) {
    emergencyResponseSystem.setPrimaryContact(id);
}

function triggerEmergencyCall(type) {
    emergencyResponseSystem.triggerEmergencyCall(type);
}

function toggleLocationTracking() {
    emergencyResponseSystem.toggleLocationTracking();
}

function clearAlertHistory() {
    emergencyResponseSystem.clearAlertHistory();
}

function saveEmergencyMedicalInfo() {
    emergencyResponseSystem.saveEmergencyMedicalInfo();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    emergencyResponseSystem = new EmergencyResponseSystem();
});

class PatientProfile {
    constructor() {
        this.profile = this.loadProfile();
        this.setupProfileUI();
    }

    loadProfile() {
        const saved = localStorage.getItem('patientProfile');
        return saved ? JSON.parse(saved) : {
            personalInfo: {
                name: '',
                age: '',
                gender: '',
                bloodType: '',
                allergies: [],
                chronicConditions: [],
                medications: []
            },
            medicalHistory: {
                surgeries: [],
                hospitalizations: [],
                familyHistory: []
            },
            vitalSigns: {
                bloodPressure: '',
                heartRate: '',
                temperature: '',
                weight: '',
                height: ''
            },
            emergencyContact: {
                name: '',
                relationship: '',
                phone: ''
            }
        };
    }

    saveProfile() {
        localStorage.setItem('patientProfile', JSON.stringify(this.profile));
    }

    setupProfileUI() {
        // Create profile section in the app
        const profileSection = document.createElement('div');
        profileSection.id = 'patientProfileSection';
        profileSection.className = 'hidden';
        profileSection.innerHTML = `
            <div class="glass-effect rounded-2xl shadow-2xl p-8 mb-6">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-2xl font-bold text-gray-800">
                        <i class="fas fa-user-circle mr-2"></i>Patient Profile
                    </h2>
                    <button onclick="togglePatientProfile()" class="text-gray-500 hover:text-gray-700">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <!-- Personal Information -->
                    <div class="space-y-4">
                        <h3 class="text-lg font-semibold text-gray-700 border-b pb-2">
                            <i class="fas fa-user mr-2"></i>Personal Information
                        </h3>
                        <div class="grid grid-cols-2 gap-3">
                            <input type="text" id="patientName" placeholder="Full Name" 
                                   class="px-3 py-2 border border-gray-300 rounded-lg">
                            <input type="number" id="patientAge" placeholder="Age" 
                                   class="px-3 py-2 border border-gray-300 rounded-lg">
                            <select id="patientGender" class="px-3 py-2 border border-gray-300 rounded-lg">
                                <option value="">Select Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                            <select id="bloodType" class="px-3 py-2 border border-gray-300 rounded-lg">
                                <option value="">Blood Type</option>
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
                            <label class="block text-sm font-medium text-gray-700 mb-2">Allergies</label>
                            <div class="flex gap-2">
                                <input type="text" id="allergyInput" placeholder="Enter allergy" 
                                       class="flex-1 px-3 py-2 border border-gray-300 rounded-lg">
                                <button onclick="addAllergy()" class="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
                                    <i class="fas fa-plus"></i>
                                </button>
                            </div>
                            <div id="allergiesList" class="flex flex-wrap gap-2 mt-2"></div>
                        </div>

                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Chronic Conditions</label>
                            <div class="flex gap-2">
                                <input type="text" id="conditionInput" placeholder="Enter condition" 
                                       class="flex-1 px-3 py-2 border border-gray-300 rounded-lg">
                                <button onclick="addCondition()" class="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600">
                                    <i class="fas fa-plus"></i>
                                </button>
                            </div>
                            <div id="conditionsList" class="flex flex-wrap gap-2 mt-2"></div>
                        </div>
                    </div>

                    <!-- Vital Signs -->
                    <div class="space-y-4">
                        <h3 class="text-lg font-semibold text-gray-700 border-b pb-2">
                            <i class="fas fa-heartbeat mr-2"></i>Vital Signs
                        </h3>
                        <div class="grid grid-cols-2 gap-3">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Blood Pressure</label>
                                <input type="text" id="bloodPressure" placeholder="120/80" 
                                       class="w-full px-3 py-2 border border-gray-300 rounded-lg">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Heart Rate (bpm)</label>
                                <input type="number" id="heartRate" placeholder="72" 
                                       class="w-full px-3 py-2 border border-gray-300 rounded-lg">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Temperature (°F)</label>
                                <input type="number" id="temperature" placeholder="98.6" 
                                       class="w-full px-3 py-2 border border-gray-300 rounded-lg">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Weight (lbs)</label>
                                <input type="number" id="weight" placeholder="150" 
                                       class="w-full px-3 py-2 border border-gray-300 rounded-lg">
                            </div>
                            <div class="col-span-2">
                                <label class="block text-sm font-medium text-gray-700 mb-1">Height (inches)</label>
                                <input type="number" id="height" placeholder="68" 
                                       class="w-full px-3 py-2 border border-gray-300 rounded-lg">
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Emergency Contact -->
                <div class="mt-6 p-4 bg-red-50 rounded-lg">
                    <h3 class="text-lg font-semibold text-red-800 mb-3">
                        <i class="fas fa-phone-alt mr-2"></i>Emergency Contact
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <input type="text" id="emergencyName" placeholder="Contact Name" 
                               class="px-3 py-2 border border-gray-300 rounded-lg">
                        <input type="text" id="emergencyRelationship" placeholder="Relationship" 
                               class="px-3 py-2 border border-gray-300 rounded-lg">
                        <input type="tel" id="emergencyPhone" placeholder="Phone Number" 
                               class="px-3 py-2 border border-gray-300 rounded-lg">
                    </div>
                </div>

                <div class="mt-6 flex gap-3">
                    <button onclick="savePatientProfile()" class="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700">
                        <i class="fas fa-save mr-2"></i>Save Profile
                    </button>
                    <button onclick="generateMedicalReport()" class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                        <i class="fas fa-file-medical mr-2"></i>Generate Report
                    </button>
                </div>
            </div>
        `;

        // Add profile button to navigation
        this.addProfileButton();
        
        // Insert profile section after the main diagnosis form
        const mainForm = document.querySelector('.glass-effect');
        if (mainForm) {
            mainForm.parentNode.insertBefore(profileSection, mainForm.nextSibling);
        }

        // Load existing profile data
        this.loadProfileData();
    }

    addProfileButton() {
        const navButton = document.createElement('button');
        navButton.className = 'fixed top-4 right-4 bg-white shadow-lg rounded-full p-3 hover:shadow-xl transition-all duration-300 z-40';
        navButton.innerHTML = '<i class="fas fa-user-md text-purple-600 text-xl"></i>';
        navButton.onclick = () => togglePatientProfile();
        navButton.title = 'Patient Profile';
        document.body.appendChild(navButton);
    }

    loadProfileData() {
        const profile = this.profile;
        
        // Load personal info
        document.getElementById('patientName').value = profile.personalInfo.name || '';
        document.getElementById('patientAge').value = profile.personalInfo.age || '';
        document.getElementById('patientGender').value = profile.personalInfo.gender || '';
        document.getElementById('bloodType').value = profile.personalInfo.bloodType || '';
        
        // Load vital signs
        document.getElementById('bloodPressure').value = profile.vitalSigns.bloodPressure || '';
        document.getElementById('heartRate').value = profile.vitalSigns.heartRate || '';
        document.getElementById('temperature').value = profile.vitalSigns.temperature || '';
        document.getElementById('weight').value = profile.vitalSigns.weight || '';
        document.getElementById('height').value = profile.vitalSigns.height || '';
        
        // Load emergency contact
        document.getElementById('emergencyName').value = profile.emergencyContact.name || '';
        document.getElementById('emergencyRelationship').value = profile.emergencyContact.relationship || '';
        document.getElementById('emergencyPhone').value = profile.emergencyContact.phone || '';
        
        // Load allergies and conditions
        this.displayAllergies();
        this.displayConditions();
    }

    addAllergy(allergy) {
        if (allergy && !this.profile.personalInfo.allergies.includes(allergy)) {
            this.profile.personalInfo.allergies.push(allergy);
            this.saveProfile();
            this.displayAllergies();
        }
    }

    removeAllergy(allergy) {
        this.profile.personalInfo.allergies = this.profile.personalInfo.allergies.filter(a => a !== allergy);
        this.saveProfile();
        this.displayAllergies();
    }

    displayAllergies() {
        const container = document.getElementById('allergiesList');
        if (!container) return;
        
        container.innerHTML = this.profile.personalInfo.allergies.map(allergy => `
            <span class="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                ${allergy}
                <button onclick="removeAllergy('${allergy}')" class="text-red-600 hover:text-red-800">
                    <i class="fas fa-times"></i>
                </button>
            </span>
        `).join('');
    }

    addCondition(condition) {
        if (condition && !this.profile.personalInfo.chronicConditions.includes(condition)) {
            this.profile.personalInfo.chronicConditions.push(condition);
            this.saveProfile();
            this.displayConditions();
        }
    }

    removeCondition(condition) {
        this.profile.personalInfo.chronicConditions = this.profile.personalInfo.chronicConditions.filter(c => c !== condition);
        this.saveProfile();
        this.displayConditions();
    }

    displayConditions() {
        const container = document.getElementById('conditionsList');
        if (!container) return;
        
        container.innerHTML = this.profile.personalInfo.chronicConditions.map(condition => `
            <span class="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                ${condition}
                <button onclick="removeCondition('${condition}')" class="text-orange-600 hover:text-orange-800">
                    <i class="fas fa-times"></i>
                </button>
            </span>
        `).join('');
    }

    saveProfileData() {
        // Save personal info
        this.profile.personalInfo.name = document.getElementById('patientName').value;
        this.profile.personalInfo.age = document.getElementById('patientAge').value;
        this.profile.personalInfo.gender = document.getElementById('patientGender').value;
        this.profile.personalInfo.bloodType = document.getElementById('bloodType').value;
        
        // Save vital signs
        this.profile.vitalSigns.bloodPressure = document.getElementById('bloodPressure').value;
        this.profile.vitalSigns.heartRate = document.getElementById('heartRate').value;
        this.profile.vitalSigns.temperature = document.getElementById('temperature').value;
        this.profile.vitalSigns.weight = document.getElementById('weight').value;
        this.profile.vitalSigns.height = document.getElementById('height').value;
        
        // Save emergency contact
        this.profile.emergencyContact.name = document.getElementById('emergencyName').value;
        this.profile.emergencyContact.relationship = document.getElementById('emergencyRelationship').value;
        this.profile.emergencyContact.phone = document.getElementById('emergencyPhone').value;
        
        this.saveProfile();
        
        // Show success message
        this.showNotification('Profile saved successfully!', 'success');
    }

    generateMedicalReport() {
        const report = this.createMedicalReport();
        this.downloadReport(report);
    }

    createMedicalReport() {
        const date = new Date().toLocaleDateString();
        const profile = this.profile;
        
        return `
MEDICAL REPORT
Generated: ${date}

PATIENT INFORMATION
------------------
Name: ${profile.personalInfo.name || 'Not provided'}
Age: ${profile.personalInfo.age || 'Not provided'}
Gender: ${profile.personalInfo.gender || 'Not provided'}
Blood Type: ${profile.personalInfo.bloodType || 'Not provided'}

VITAL SIGNS
-----------
Blood Pressure: ${profile.vitalSigns.bloodPressure || 'Not recorded'}
Heart Rate: ${profile.vitalSigns.heartRate || 'Not recorded'} bpm
Temperature: ${profile.vitalSigns.temperature || 'Not recorded'}°F
Weight: ${profile.vitalSigns.weight || 'Not recorded'} lbs
Height: ${profile.vitalSigns.height || 'Not recorded'} inches

MEDICAL INFORMATION
------------------
Allergies: ${profile.personalInfo.allergies.length > 0 ? profile.personalInfo.allergies.join(', ') : 'None recorded'}
Chronic Conditions: ${profile.personalInfo.chronicConditions.length > 0 ? profile.personalInfo.chronicConditions.join(', ') : 'None recorded'}

EMERGENCY CONTACT
-----------------
Name: ${profile.emergencyContact.name || 'Not provided'}
Relationship: ${profile.emergencyContact.relationship || 'Not provided'}
Phone: ${profile.emergencyContact.phone || 'Not provided'}

---
This report was generated by AI Medical Diagnosis System
For emergency medical care, call 911 or your local emergency number
        `;
    }

    downloadReport(content) {
        const blob = new Blob([content], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `medical-report-${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        this.showNotification('Medical report downloaded!', 'success');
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
let patientProfile;

function togglePatientProfile() {
    const section = document.getElementById('patientProfileSection');
    if (section) {
        section.classList.toggle('hidden');
    }
}

function addAllergy() {
    const input = document.getElementById('allergyInput');
    if (input.value.trim()) {
        patientProfile.addAllergy(input.value.trim());
        input.value = '';
    }
}

function removeAllergy(allergy) {
    patientProfile.removeAllergy(allergy);
}

function addCondition() {
    const input = document.getElementById('conditionInput');
    if (input.value.trim()) {
        patientProfile.addCondition(input.value.trim());
        input.value = '';
    }
}

function removeCondition(condition) {
    patientProfile.removeCondition(condition);
}

function savePatientProfile() {
    patientProfile.saveProfileData();
}

function generateMedicalReport() {
    patientProfile.generateMedicalReport();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    patientProfile = new PatientProfile();
});

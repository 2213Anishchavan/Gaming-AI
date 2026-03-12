class DrugInteractionChecker {
    constructor() {
        this.drugDatabase = this.initializeDrugDatabase();
        this.setupInteractionUI();
    }

    initializeDrugDatabase() {
        return {
            // Common drug interactions
            interactions: {
                'warfarin': {
                    'aspirin': 'High risk - Increased bleeding risk',
                    'ibuprofen': 'High risk - Increased bleeding risk',
                    'acetaminophen': 'Moderate risk - Monitor liver function',
                    'alcohol': 'High risk - Increased bleeding risk'
                },
                'lisinopril': {
                    'potassium': 'High risk - Hyperkalemia',
                    'nsaids': 'Moderate risk - Reduced kidney function',
                    'alcohol': 'Moderate risk - Increased dizziness'
                },
                'metformin': {
                    'contrast_dye': 'High risk - Lactic acidosis',
                    'alcohol': 'Moderate risk - Increased lactic acidosis risk',
                    'diuretics': 'Moderate risk - Kidney function impact'
                },
                'atorvastatin': {
                    'grapefruit': 'High risk - Increased drug levels',
                    'clarithromycin': 'High risk - Muscle damage risk',
                    'alcohol': 'Moderate risk - Increased liver risk'
                },
                'sertraline': {
                    'mao_inhibitors': 'High risk - Serotonin syndrome',
                    'tramadol': 'High risk - Serotonin syndrome',
                    'alcohol': 'Moderate risk - Increased drowsiness'
                },
                'albuterol': {
                    'beta_blockers': 'Moderate risk - Reduced effectiveness',
                    'caffeine': 'Moderate risk - Increased heart rate',
                    'alcohol': 'Low risk - Increased heart rate'
                },
                'insulin': {
                    'beta_blockers': 'Moderate risk - Masked hypoglycemia',
                    'alcohol': 'High risk - Hypoglycemia',
                    'steroids': 'High risk - Increased insulin needs'
                },
                'levothyroxine': {
                    'calcium': 'Moderate risk - Reduced absorption',
                    'iron': 'Moderate risk - Reduced absorption',
                    'antacids': 'Moderate risk - Reduced absorption'
                },
                'amoxicillin': {
                    'alcohol': 'Moderate risk - Reduced effectiveness',
                    'birth_control': 'Moderate risk - Reduced effectiveness'
                },
                'prednisone': {
                    'nsaids': 'High risk - GI bleeding risk',
                    'alcohol': 'High risk - GI bleeding risk',
                    'diabetes_meds': 'High risk - Increased blood sugar'
                }
            },
            // Drug side effects
            sideEffects: {
                'warfarin': ['Bleeding', 'Bruising', 'Nosebleeds'],
                'lisinopril': ['Dry cough', 'Dizziness', 'Headache'],
                'metformin': ['Nausea', 'Diarrhea', 'Stomach upset'],
                'atorvastatin': ['Muscle pain', 'Liver enzyme changes', 'Digestive issues'],
                'sertraline': ['Nausea', 'Insomnia', 'Sexual dysfunction'],
                'albuterol': ['Tremor', 'Rapid heartbeat', 'Nervousness'],
                'insulin': ['Hypoglycemia', 'Weight gain', 'Injection site reactions'],
                'levothyroxine': ['Heart palpitations', 'Weight loss', 'Anxiety'],
                'amoxicillin': ['Rash', 'Nausea', 'Diarrhea'],
                'prednisone': ['Weight gain', 'Mood changes', 'Increased appetite']
            },
            // Common drug names and alternatives
            drugNames: {
                'warfarin': ['Coumadin', 'Jantoven'],
                'lisinopril': ['Zestril', 'Prinivil'],
                'metformin': ['Glucophage', 'Fortamet'],
                'atorvastatin': ['Lipitor'],
                'sertraline': ['Zoloft'],
                'albuterol': ['Proventil', 'Ventolin'],
                'insulin': ['Humalog', 'Novolog', 'Lantus'],
                'levothyroxine': ['Synthroid', 'Levoxyl'],
                'amoxicillin': ['Amoxil'],
                'prednisone': ['Deltasone', 'Rayos']
            }
        };
    }

    setupInteractionUI() {
        // Create interaction checker section
        const interactionSection = document.createElement('div');
        interactionSection.id = 'drugInteractionSection';
        interactionSection.className = 'hidden';
        interactionSection.innerHTML = `
            <div class="glass-effect rounded-2xl shadow-2xl p-8 mb-6">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-2xl font-bold text-gray-800">
                        <i class="fas fa-pills mr-2"></i>Drug Interaction Checker
                    </h2>
                    <button onclick="toggleDrugInteraction()" class="text-gray-500 hover:text-gray-700">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>

                <!-- Drug Input Section -->
                <div class="bg-yellow-50 rounded-lg p-4 mb-6">
                    <h3 class="text-lg font-semibold text-yellow-800 mb-3">Add Medications</h3>
                    <div class="flex gap-3 mb-3">
                        <input type="text" id="drugInput" placeholder="Enter medication name (e.g., aspirin, lisinopril)" 
                               class="flex-1 px-3 py-2 border border-gray-300 rounded-lg">
                        <button onclick="addDrug()" 
                                class="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700">
                            <i class="fas fa-plus mr-2"></i>Add Drug
                        </button>
                    </div>
                    <div id="drugSuggestions" class="text-sm text-gray-600 mb-2"></div>
                    <div id="drugList" class="flex flex-wrap gap-2"></div>
                </div>

                <!-- Interaction Results -->
                <div class="bg-white rounded-lg p-4 border border-gray-200">
                    <h3 class="text-lg font-semibold text-gray-800 mb-3">Interaction Analysis</h3>
                    <div id="interactionResults" class="space-y-3">
                        <p class="text-gray-500 text-center py-4">Add medications to check for interactions</p>
                    </div>
                </div>

                <!-- Side Effects Information -->
                <div class="mt-6 bg-blue-50 rounded-lg p-4">
                    <h3 class="text-lg font-semibold text-blue-800 mb-3">Side Effects Information</h3>
                    <div id="sideEffectsInfo" class="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <p class="text-gray-500">Side effects will appear when medications are added</p>
                    </div>
                </div>

                <!-- Emergency Warning -->
                <div class="mt-6 bg-red-50 border-l-4 border-red-500 p-4 rounded">
                    <div class="flex items-center">
                        <i class="fas fa-exclamation-triangle text-red-500 mr-3"></i>
                        <div>
                            <p class="font-semibold text-red-800">Medical Disclaimer</p>
                            <p class="text-red-700 text-sm">This checker provides basic information only. Always consult your healthcare provider or pharmacist about drug interactions.</p>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Add interaction checker button
        this.addInteractionButton();
        
        // Insert interaction section
        const trackerSection = document.getElementById('symptomTrackerSection');
        if (trackerSection) {
            trackerSection.parentNode.insertBefore(interactionSection, trackerSection.nextSibling);
        }

        // Setup autocomplete
        this.setupAutocomplete();
    }

    addInteractionButton() {
        const navButton = document.createElement('button');
        navButton.className = 'fixed top-4 right-36 bg-white shadow-lg rounded-full p-3 hover:shadow-xl transition-all duration-300 z-40';
        navButton.innerHTML = '<i class="fas fa-prescription-bottle text-yellow-600 text-xl"></i>';
        navButton.onclick = () => toggleDrugInteraction();
        navButton.title = 'Drug Interaction Checker';
        document.body.appendChild(navButton);
    }

    setupAutocomplete() {
        const input = document.getElementById('drugInput');
        if (!input) return;

        input.addEventListener('input', (e) => {
            const value = e.target.value.toLowerCase();
            const suggestions = this.getDrugSuggestions(value);
            this.displaySuggestions(suggestions);
        });

        input.addEventListener('blur', () => {
            setTimeout(() => {
                document.getElementById('drugSuggestions').innerHTML = '';
            }, 200);
        });
    }

    getDrugSuggestions(query) {
        if (query.length < 2) return [];
        
        const suggestions = [];
        const drugs = this.drugDatabase.drugNames;
        
        for (const [generic, brands] of Object.entries(drugs)) {
            if (generic.includes(query)) {
                suggestions.push({ name: generic, type: 'generic' });
            }
            brands.forEach(brand => {
                if (brand.toLowerCase().includes(query)) {
                    suggestions.push({ name: brand, type: 'brand', generic: generic });
                }
            });
        }
        
        return suggestions.slice(0, 5);
    }

    displaySuggestions(suggestions) {
        const container = document.getElementById('drugSuggestions');
        if (!container) return;
        
        if (suggestions.length === 0) {
            container.innerHTML = '';
            return;
        }
        
        container.innerHTML = suggestions.map(s => 
            `<span class="inline-block bg-gray-100 px-2 py-1 rounded text-xs mr-2 mb-1 cursor-pointer hover:bg-gray-200" 
                   onclick="selectSuggestion('${s.name}', '${s.generic || s.name}')">
                ${s.name} ${s.type === 'brand' ? `(${s.generic})` : ''}
            </span>`
        ).join('');
    }

    addDrug(drugName, genericName = null) {
        const normalizedDrug = this.normalizeDrugName(drugName);
        const generic = genericName || normalizedDrug;
        
        if (!this.currentDrugs) {
            this.currentDrugs = [];
        }
        
        if (this.currentDrugs.includes(generic)) {
            this.showNotification('Drug already added', 'warning');
            return;
        }
        
        this.currentDrugs.push(generic);
        this.displayDrugs();
        this.checkInteractions();
        this.displaySideEffects();
        
        // Clear input
        document.getElementById('drugInput').value = '';
        document.getElementById('drugSuggestions').innerHTML = '';
    }

    normalizeDrugName(drugName) {
        const name = drugName.toLowerCase().trim();
        
        // Check if it's a brand name
        for (const [generic, brands] of Object.entries(this.drugDatabase.drugNames)) {
            if (brands.some(brand => brand.toLowerCase() === name)) {
                return generic;
            }
        }
        
        return name;
    }

    displayDrugs() {
        const container = document.getElementById('drugList');
        if (!container) return;
        
        container.innerHTML = this.currentDrugs.map(drug => `
            <span class="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                ${drug.charAt(0).toUpperCase() + drug.slice(1)}
                <button onclick="removeDrug('${drug}')" class="text-yellow-600 hover:text-yellow-800">
                    <i class="fas fa-times"></i>
                </button>
            </span>
        `).join('');
    }

    removeDrug(drug) {
        this.currentDrugs = this.currentDrugs.filter(d => d !== drug);
        this.displayDrugs();
        this.checkInteractions();
        this.displaySideEffects();
    }

    checkInteractions() {
        const container = document.getElementById('interactionResults');
        if (!container) return;
        
        if (this.currentDrugs.length < 2) {
            container.innerHTML = '<p class="text-gray-500 text-center py-4">Add at least 2 medications to check for interactions</p>';
            return;
        }
        
        const interactions = this.findInteractions();
        
        if (interactions.length === 0) {
            container.innerHTML = `
                <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div class="flex items-center">
                        <i class="fas fa-check-circle text-green-600 mr-3"></i>
                        <p class="text-green-800">No known interactions detected between the selected medications</p>
                    </div>
                </div>
            `;
            return;
        }
        
        container.innerHTML = interactions.map(interaction => {
            const riskClass = this.getRiskClass(interaction.risk);
            const riskIcon = this.getRiskIcon(interaction.risk);
            
            return `
                <div class="${riskClass} border rounded-lg p-4">
                    <div class="flex items-start">
                        <i class="fas ${riskIcon} mr-3 mt-1"></i>
                        <div>
                            <h4 class="font-semibold mb-1">${interaction.drug1} + ${interaction.drug2}</h4>
                            <p class="text-sm">${interaction.description}</p>
                            <span class="inline-block mt-2 px-2 py-1 rounded text-xs font-medium ${riskClass}">
                                ${interaction.risk.toUpperCase()} RISK
                            </span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    findInteractions() {
        const interactions = [];
        const checked = new Set();
        
        for (let i = 0; i < this.currentDrugs.length; i++) {
            for (let j = i + 1; j < this.currentDrugs.length; j++) {
                const drug1 = this.currentDrugs[i];
                const drug2 = this.currentDrugs[j];
                const pairKey = [drug1, drug2].sort().join('-');
                
                if (checked.has(pairKey)) continue;
                checked.add(pairKey);
                
                // Check drug1 -> drug2
                if (this.drugDatabase.interactions[drug1] && this.drugDatabase.interactions[drug1][drug2]) {
                    interactions.push({
                        drug1: drug1,
                        drug2: drug2,
                        description: this.drugDatabase.interactions[drug1][drug2],
                        risk: this.extractRisk(this.drugDatabase.interactions[drug1][drug2])
                    });
                }
                
                // Check drug2 -> drug1
                else if (this.drugDatabase.interactions[drug2] && this.drugDatabase.interactions[drug2][drug1]) {
                    interactions.push({
                        drug1: drug1,
                        drug2: drug2,
                        description: this.drugDatabase.interactions[drug2][drug1],
                        risk: this.extractRisk(this.drugDatabase.interactions[drug2][drug1])
                    });
                }
            }
        }
        
        return interactions;
    }

    extractRisk(description) {
        if (description.toLowerCase().includes('high risk')) return 'high';
        if (description.toLowerCase().includes('moderate risk')) return 'moderate';
        return 'low';
    }

    getRiskClass(risk) {
        const classes = {
            'high': 'bg-red-50 border-red-200 text-red-800',
            'moderate': 'bg-yellow-50 border-yellow-200 text-yellow-800',
            'low': 'bg-blue-50 border-blue-200 text-blue-800'
        };
        return classes[risk] || classes['low'];
    }

    getRiskIcon(risk) {
        const icons = {
            'high': 'fa-exclamation-triangle text-red-600',
            'moderate': 'fa-exclamation-circle text-yellow-600',
            'low': 'fa-info-circle text-blue-600'
        };
        return icons[risk] || icons['low'];
    }

    displaySideEffects() {
        const container = document.getElementById('sideEffectsInfo');
        if (!container) return;
        
        if (this.currentDrugs.length === 0) {
            container.innerHTML = '<p class="text-gray-500">Side effects will appear when medications are added</p>';
            return;
        }
        
        container.innerHTML = this.currentDrugs.map(drug => {
            const sideEffects = this.drugDatabase.sideEffects[drug] || [];
            return `
                <div class="bg-white border border-gray-200 rounded-lg p-3">
                    <h4 class="font-semibold text-gray-800 mb-2">${drug.charAt(0).toUpperCase() + drug.slice(1)}</h4>
                    <ul class="text-sm text-gray-600 space-y-1">
                        ${sideEffects.map(effect => `<li><i class="fas fa-circle text-xs mr-2"></i>${effect}</li>`).join('')}
                    </ul>
                </div>
            `;
        }).join('');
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
let drugInteractionChecker;

function toggleDrugInteraction() {
    const section = document.getElementById('drugInteractionSection');
    if (section) {
        section.classList.toggle('hidden');
    }
}

function addDrug() {
    const input = document.getElementById('drugInput');
    if (input.value.trim()) {
        drugInteractionChecker.addDrug(input.value.trim());
    }
}

function selectSuggestion(name, generic) {
    document.getElementById('drugInput').value = name;
    drugInteractionChecker.addDrug(name, generic);
}

function removeDrug(drug) {
    drugInteractionChecker.removeDrug(drug);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    drugInteractionChecker = new DrugInteractionChecker();
});

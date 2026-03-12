class AIHealthAssistant {
    constructor() {
        this.conversationHistory = [];
        this.isProcessing = false;
        this.setupAssistantUI();
        this.initializeAIResponses();
    }

    setupAssistantUI() {
        const assistantSection = document.createElement('div');
        assistantSection.id = 'aiAssistantSection';
        assistantSection.className = 'hidden';
        assistantSection.innerHTML = `
            <div class="glass-effect rounded-2xl shadow-2xl p-8 mb-6">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-2xl font-bold text-gray-800">
                        <i class="fas fa-robot mr-2"></i>AI Medical Assistant
                    </h2>
                    <button onclick="toggleAIAssistant()" class="text-gray-500 hover:text-gray-700">
                        <i class="fas fa-times text-xl"></i>
                    </button>
                </div>

                <!-- Chat Interface -->
                <div class="bg-white rounded-lg border border-gray-200" style="height: 500px;">
                    <!-- Chat Header -->
                    <div class="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4 rounded-t-lg">
                        <div class="flex items-center">
                            <div class="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3">
                                <i class="fas fa-user-md text-purple-600"></i>
                            </div>
                            <div>
                                <h3 class="font-semibold">Dr. AI Assistant</h3>
                                <p class="text-sm opacity-90">Medical AI • Online</p>
                            </div>
                            <div class="ml-auto">
                                <span id="aiStatus" class="w-2 h-2 bg-green-400 rounded-full inline-block animate-pulse"></span>
                            </div>
                        </div>
                    </div>

                    <!-- Chat Messages -->
                    <div id="chatMessages" class="h-80 overflow-y-auto p-4 space-y-3">
                        <div class="flex items-start">
                            <div class="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                                <i class="fas fa-robot text-purple-600 text-sm"></i>
                            </div>
                            <div class="bg-gray-100 rounded-lg p-3 max-w-md">
                                <p class="text-sm text-gray-800">Hello! I'm your AI medical assistant. I can help you with:</p>
                                <ul class="text-sm text-gray-700 mt-2 space-y-1">
                                    <li>• Symptom analysis and assessment</li>
                                    <li>• Health information and education</li>
                                    <li>• Medication questions</li>
                                    <li>• Lifestyle recommendations</li>
                                    <li>• Emergency guidance</li>
                                </ul>
                                <p class="text-sm text-gray-800 mt-2">Remember: I'm not a substitute for professional medical care. For emergencies, call 911.</p>
                                <p class="text-sm text-gray-600 mt-2">How can I help you today?</p>
                            </div>
                        </div>
                    </div>

                    <!-- Quick Actions -->
                    <div class="border-t border-gray-200 p-3">
                        <div class="flex flex-wrap gap-2 mb-3">
                            <button onclick="sendQuickMessage('I have a headache')" 
                                    class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm hover:bg-blue-200">
                                🤕 Headache
                            </button>
                            <button onclick="sendQuickMessage('I feel feverish')" 
                                    class="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm hover:bg-orange-200">
                                🌡️ Fever
                            </button>
                            <button onclick="sendQuickMessage('I have stomach pain')" 
                                    class="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm hover:bg-green-200">
                                🤢 Stomach Pain
                            </button>
                            <button onclick="sendQuickMessage('I feel anxious')" 
                                    class="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm hover:bg-purple-200">
                                😰 Anxiety
                            </button>
                            <button onclick="sendQuickMessage('Chest pain')" 
                                    class="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm hover:bg-red-200">
                                ⚠️ Chest Pain
                            </button>
                            <button onclick="sendQuickMessage('Medication question')" 
                                    class="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm hover:bg-indigo-200">
                                💊 Medication
                            </button>
                        </div>

                        <!-- Input Area -->
                        <div class="flex gap-2">
                            <input type="text" id="aiChatInput" 
                                   placeholder="Type your medical question..." 
                                   class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                   onkeypress="if(event.key === 'Enter') sendMessage()">
                            <button onclick="sendMessage()" id="sendBtn"
                                    class="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
                                <i class="fas fa-paper-plane"></i>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Health Assessment Tools -->
                <div class="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button onclick="startSymptomAssessment()" 
                            class="bg-blue-50 border border-blue-200 rounded-lg p-4 hover:bg-blue-100">
                        <i class="fas fa-stethoscope text-blue-600 text-2xl mb-2"></i>
                        <h4 class="font-semibold text-blue-800">Symptom Assessment</h4>
                        <p class="text-sm text-blue-600">Comprehensive symptom analysis</p>
                    </button>
                    
                    <button onclick="startHealthRiskAnalysis()" 
                            class="bg-green-50 border border-green-200 rounded-lg p-4 hover:bg-green-100">
                        <i class="fas fa-chart-line text-green-600 text-2xl mb-2"></i>
                        <h4 class="font-semibold text-green-800">Health Risk Analysis</h4>
                        <p class="text-sm text-green-600">AI-powered risk assessment</p>
                    </button>
                    
                    <button onclick="startMedicationReview()" 
                            class="bg-purple-50 border border-purple-200 rounded-lg p-4 hover:bg-purple-100">
                        <i class="fas fa-pills text-purple-600 text-2xl mb-2"></i>
                        <h4 class="font-semibold text-purple-800">Medication Review</h4>
                        <p class="text-sm text-purple-600">Medication safety check</p>
                    </button>
                </div>

                <!-- AI Insights -->
                <div class="mt-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4">
                    <h3 class="font-semibold text-indigo-800 mb-3">
                        <i class="fas fa-brain mr-2"></i>AI Health Insights
                    </h3>
                    <div id="aiInsights" class="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div class="bg-white rounded-lg p-3">
                            <h4 class="font-medium text-gray-800 mb-1">Today's Health Tip</h4>
                            <p class="text-sm text-gray-600">Stay hydrated! Aim for 8 glasses of water daily to maintain optimal body function.</p>
                        </div>
                        <div class="bg-white rounded-lg p-3">
                            <h4 class="font-medium text-gray-800 mb-1">Preventive Care</h4>
                            <p class="text-sm text-gray-600">Regular exercise for 30 minutes can reduce heart disease risk by 35%.</p>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.addAssistantButton();
        
        const monitoringSection = document.getElementById('realTimeMonitoringSection');
        if (monitoringSection) {
            monitoringSection.parentNode.insertBefore(assistantSection, monitoringSection.nextSibling);
        }

        // Initialize chat
        this.updateChatStatus();
    }

    addAssistantButton() {
        const navButton = document.createElement('button');
        navButton.className = 'fixed top-4 right-84 bg-white shadow-lg rounded-full p-3 hover:shadow-xl transition-all duration-300 z-40';
        navButton.innerHTML = '<i class="fas fa-robot text-purple-600 text-xl"></i>';
        navButton.onclick = () => toggleAIAssistant();
        navButton.title = 'AI Medical Assistant';
        document.body.appendChild(navButton);
    }

    initializeAIResponses() {
        this.aiResponses = {
            greetings: [
                "Hello! How can I help you with your health concerns today?",
                "Hi there! What health questions can I assist you with?",
                "Welcome! I'm here to help with your medical questions."
            ],
            headache: [
                "I understand you're experiencing a headache. Can you tell me more about it? Where is the pain located, how severe is it on a scale of 1-10, and when did it start?",
                "Headaches can have many causes. Is this a new type of headache for you? Are you experiencing any other symptoms like nausea, vision changes, or sensitivity to light?",
                "For mild headaches, rest in a quiet, dark room may help. Stay hydrated and consider over-the-counter pain relievers if appropriate. If the headache is severe or sudden, seek medical attention."
            ],
            fever: [
                "I see you're feeling feverish. Have you taken your temperature? What reading did you get?",
                "Fever is your body's way of fighting infection. Are you experiencing other symptoms like chills, body aches, or sweating?",
                "For temperatures under 102°F (38.9°C), rest and fluids are important. For higher fevers or if you have other concerning symptoms, consult a healthcare provider."
            ],
            stomach_pain: [
                "Stomach pain can have many causes. Can you describe the pain - is it sharp, dull, cramping? Where exactly is it located?",
                "Have you noticed any changes in your bowel habits, appetite, or are you experiencing nausea or vomiting?",
                "Mild stomach pain may resolve with rest and avoiding irritating foods. However, severe pain, fever, or persistent symptoms warrant medical evaluation."
            ],
            anxiety: [
                "I understand anxiety can be very distressing. Are you experiencing physical symptoms like rapid heartbeat, shortness of breath, or restlessness?",
                "Anxiety is very common and treatable. Deep breathing exercises, mindfulness, and regular physical activity can help manage symptoms.",
                "If anxiety is interfering with your daily life, consider speaking with a healthcare provider. They can recommend treatments ranging from therapy to medication if needed."
            ],
            chest_pain: [
                "Chest pain can be a medical emergency. If you're experiencing severe chest pain, shortness of breath, or pain radiating to your arm or jaw, call 911 immediately.",
                "While waiting for medical help, try to stay calm and rest. If you have aspirin available and aren't allergic, chew one slowly.",
                "Chest pain should never be ignored. Even if it seems mild, it's important to get medical evaluation to rule out serious conditions."
            ],
            medication: [
                "I can help with general medication information, but always follow your healthcare provider's specific instructions. What medication questions do you have?",
                "Remember to tell your healthcare provider about all medications you take, including over-the-counter drugs and supplements.",
                "Never stop taking prescribed medication without consulting your healthcare provider, even if you feel better."
            ],
            emergency: [
                "This sounds like it could be a medical emergency. Please call 911 or go to the nearest emergency room immediately.",
                "Don't wait to get help for emergency symptoms. It's always better to be safe and get evaluated by medical professionals.",
                "While waiting for emergency services, try to remain calm and follow any specific instructions they provide."
            ],
            default: [
                "That's an important health question. Can you provide more details so I can give you better guidance?",
                "I'd like to help you with that. Could you tell me more about your symptoms or concerns?",
                "Health concerns deserve careful attention. What specific information can you share about your situation?"
            ]
        };
    }

    sendMessage() {
        const input = document.getElementById('aiChatInput');
        const message = input.value.trim();
        
        if (!message || this.isProcessing) return;

        this.addUserMessage(message);
        input.value = '';
        
        this.processMessage(message);
    }

    sendQuickMessage(message) {
        if (this.isProcessing) return;
        
        this.addUserMessage(message);
        this.processMessage(message);
    }

    addUserMessage(message) {
        const chatMessages = document.getElementById('chatMessages');
        const userMessage = document.createElement('div');
        userMessage.className = 'flex items-start justify-end';
        userMessage.innerHTML = `
            <div class="bg-purple-600 text-white rounded-lg p-3 max-w-md mr-3">
                <p class="text-sm">${message}</p>
                <span class="text-xs opacity-75">${new Date().toLocaleTimeString()}</span>
            </div>
            <div class="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                <i class="fas fa-user text-white text-sm"></i>
            </div>
        `;
        
        chatMessages.appendChild(userMessage);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    async processMessage(message) {
        this.isProcessing = true;
        this.updateChatStatus('thinking');

        // Simulate AI processing time
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

        const response = this.generateAIResponse(message);
        this.addAIMessage(response);
        
        this.isProcessing = false;
        this.updateChatStatus('online');
    }

    generateAIResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        // Check for emergency keywords
        if (this.containsEmergencyKeywords(lowerMessage)) {
            return this.getEmergencyResponse();
        }

        // Check for specific conditions
        if (lowerMessage.includes('headache') || lowerMessage.includes('migraine')) {
            return this.getRandomResponse('headache');
        }
        
        if (lowerMessage.includes('fever') || lowerMessage.includes('temperature') || lowerMessage.includes('feverish')) {
            return this.getRandomResponse('fever');
        }
        
        if (lowerMessage.includes('stomach') || lowerMessage.includes('abdominal') || lowerMessage.includes('belly')) {
            return this.getRandomResponse('stomach_pain');
        }
        
        if (lowerMessage.includes('anxious') || lowerMessage.includes('anxiety') || lowerMessage.includes('panic') || lowerMessage.includes('stress')) {
            return this.getRandomResponse('anxiety');
        }
        
        if (lowerMessage.includes('chest') || lowerMessage.includes('heart')) {
            return this.getRandomResponse('chest_pain');
        }
        
        if (lowerMessage.includes('medication') || lowerMessage.includes('medicine') || lowerMessage.includes('drug') || lowerMessage.includes('pill')) {
            return this.getRandomResponse('medication');
        }

        // Check for greetings
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            return this.getRandomResponse('greetings');
        }

        // Default response
        return this.getRandomResponse('default');
    }

    containsEmergencyKeywords(message) {
        const emergencyKeywords = [
            'emergency', '911', 'ambulance', 'unconscious', 'bleeding heavily',
            'can\'t breathe', 'severe pain', 'overdose', 'suicide'
        ];
        
        return emergencyKeywords.some(keyword => message.includes(keyword));
    }

    getEmergencyResponse() {
        return {
            text: "This sounds like it could be a medical emergency. Please call 911 or go to the nearest emergency room immediately. Don't wait - your health is the priority. While waiting for help, try to stay calm and follow any specific instructions from emergency services.",
            isEmergency: true
        };
    }

    getRandomResponse(category) {
        const responses = this.aiResponses[category] || this.aiResponses.default;
        return {
            text: responses[Math.floor(Math.random() * responses.length)],
            isEmergency: false
        };
    }

    addAIMessage(response) {
        const chatMessages = document.getElementById('chatMessages');
        const aiMessage = document.createElement('div');
        aiMessage.className = 'flex items-start';
        
        const messageClass = response.isEmergency ? 'bg-red-100 border border-red-200' : 'bg-gray-100';
        const textColor = response.isEmergency ? 'text-red-800' : 'text-gray-800';
        
        aiMessage.innerHTML = `
            <div class="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <i class="fas fa-robot text-purple-600 text-sm"></i>
            </div>
            <div class="${messageClass} rounded-lg p-3 max-w-md">
                <p class="text-sm ${textColor}">${response.text}</p>
                <span class="text-xs opacity-75">${new Date().toLocaleTimeString()}</span>
            </div>
        `;
        
        chatMessages.appendChild(aiMessage);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Add to conversation history
        this.conversationHistory.push({
            type: 'ai',
            message: response.text,
            timestamp: new Date().toISOString(),
            isEmergency: response.isEmergency || false
        });

        // Save conversation
        this.saveConversation();
    }

    updateChatStatus(status = 'online') {
        const statusElement = document.getElementById('aiStatus');
        if (!statusElement) return;

        const statusClasses = {
            'online': 'bg-green-400',
            'thinking': 'bg-yellow-400 animate-pulse',
            'offline': 'bg-gray-400'
        };

        statusElement.className = `w-2 h-2 ${statusClasses[status]} rounded-full inline-block`;
    }

    startSymptomAssessment() {
        this.sendQuickMessage("I'd like to start a comprehensive symptom assessment");
        
        setTimeout(() => {
            this.addAIMessage({
                text: "I'll help you conduct a thorough symptom assessment. Let me ask you some questions:\n\n1. What is your main symptom or concern?\n2. When did it start?\n3. How severe is it (1-10 scale)?\n4. What makes it better or worse?\n5. Are you experiencing any other symptoms?\n\nPlease answer these questions one by one, and I'll provide guidance based on your responses.",
                isEmergency: false
            });
        }, 1500);
    }

    startHealthRiskAnalysis() {
        this.sendQuickMessage("I want to analyze my health risks");
        
        setTimeout(() => {
            this.addAIMessage({
                text: "I can help assess your health risks based on lifestyle and medical factors. Please provide:\n\n1. Your age range\n2. Any chronic conditions\n3. Current medications\n4. Lifestyle factors (smoking, alcohol, exercise)\n5. Family medical history\n6. Any current symptoms\n\nThis analysis is for educational purposes and should complement, not replace, professional medical advice.",
                isEmergency: false
            });
        }, 1500);
    }

    startMedicationReview() {
        this.sendQuickMessage("I need a medication safety review");
        
        setTimeout(() => {
            this.addAIMessage({
                text: "I'll help review your medications for safety. Please list:\n\n1. All prescription medications (name and dose)\n2. Over-the-counter drugs and supplements\n3. Any allergies or bad reactions\n4. Why you're taking each medication\n5. When you started each medication\n\nI'll check for potential interactions and provide safety information. Always consult your pharmacist or doctor before making any changes.",
                isEmergency: false
            });
        }, 1500);
    }

    saveConversation() {
        try {
            localStorage.setItem('aiChatHistory', JSON.stringify(this.conversationHistory));
        } catch (error) {
            console.error('Failed to save conversation:', error);
        }
    }

    loadConversation() {
        try {
            const saved = localStorage.getItem('aiChatHistory');
            return saved ? JSON.parse(saved) : [];
        } catch (error) {
            console.error('Failed to load conversation:', error);
            return [];
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        const bgColor = type === 'success' ? 'bg-green-600' : 
                        type === 'warning' ? 'bg-yellow-600' : 
                        type === 'error' ? 'bg-red-600' : 'bg-purple-600';
        
        notification.className = `fixed top-20 right-4 ${bgColor} text-white p-4 rounded-lg shadow-lg z-50`;
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-robot mr-3"></i>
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
let aiHealthAssistant;

function toggleAIAssistant() {
    const section = document.getElementById('aiAssistantSection');
    if (section) {
        section.classList.toggle('hidden');
    }
}

function sendMessage() {
    aiHealthAssistant.sendMessage();
}

function sendQuickMessage(message) {
    aiHealthAssistant.sendQuickMessage(message);
}

function startSymptomAssessment() {
    aiHealthAssistant.startSymptomAssessment();
}

function startHealthRiskAnalysis() {
    aiHealthAssistant.startHealthRiskAnalysis();
}

function startMedicationReview() {
    aiHealthAssistant.startMedicationReview();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    aiHealthAssistant = new AIHealthAssistant();
});

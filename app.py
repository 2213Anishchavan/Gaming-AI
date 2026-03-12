from flask import Flask, render_template, request, jsonify
import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline
import joblib
import os

app = Flask(__name__)

class MedicalDiagnosisSystem:
    def __init__(self):
        self.model = None
        self.vectorizer = None
        self.load_or_create_model()
        self.medical_solutions = self.create_medical_solutions()
        self.emergency_symptoms = self.create_emergency_symptoms()
    
    def create_medical_solutions(self):
        return {
            "Common Cold": {
                "home_care": [
                    "Rest and get plenty of sleep",
                    "Drink warm fluids like tea with honey",
                    "Use saline nasal spray",
                    "Gargle with warm salt water",
                    "Take steam inhalation"
                ],
                "medications": [
                    "Acetaminophen (Tylenol) for fever and pain",
                    "Ibuprofen for pain and inflammation",
                    "Decongestants for nasal congestion",
                    "Cough suppressants for dry cough"
                ],
                "prevention": [
                    "Wash hands frequently",
                    "Avoid close contact with sick people",
                    "Keep immune system strong",
                    "Get adequate sleep",
                    "Stay hydrated"
                ],
                "when_to_see_doctor": [
                    "Symptoms last more than 10 days",
                    "High fever above 103°F (39.4°C)",
                    "Difficulty breathing",
                    "Severe headache or facial pain"
                ]
            },
            "Pneumonia": {
                "home_care": [
                    "Get plenty of rest",
                    "Drink lots of fluids",
                    "Use humidifier",
                    "Take deep breaths and cough",
                    "Elevate head while sleeping"
                ],
                "medications": [
                    "Antibiotics (prescription required)",
                    "Fever reducers (acetaminophen)",
                    "Pain relievers (ibuprofen)",
                    "Cough medicine"
                ],
                "prevention": [
                    "Get pneumonia vaccine",
                    "Get flu vaccine annually",
                    "Don't smoke",
                    "Practice good hygiene",
                    "Strengthen immune system"
                ],
                "when_to_see_doctor": [
                    "Immediate medical attention required",
                    "Chest pain or difficulty breathing",
                    "Confusion or changes in mental awareness",
                    "Fever above 102°F (38.9°C)"
                ]
            },
            "Migraine": {
                "home_care": [
                    "Rest in dark, quiet room",
                    "Apply cold compress to head",
                    "Practice relaxation techniques",
                    "Stay hydrated",
                    "Maintain regular sleep schedule"
                ],
                "medications": [
                    "Triptans (prescription)",
                    "NSAIDs (ibuprofen, naproxen)",
                    "Acetaminophen",
                    "Anti-nausea medications",
                    "Preventive medications (prescription)"
                ],
                "prevention": [
                    "Identify and avoid triggers",
                    "Regular exercise",
                    "Stress management",
                    "Regular sleep patterns",
                    "Stay hydrated"
                ],
                "when_to_see_doctor": [
                    "Sudden severe headache",
                    "Headache with fever and stiff neck",
                    "Headache after head injury",
                    "New headache pattern after age 50"
                ]
            },
            "Gastroenteritis": {
                "home_care": [
                    "Let stomach rest",
                    "Gradually reintroduce foods",
                    "BRAT diet (bananas, rice, applesauce, toast)",
                    "Avoid dairy and caffeine",
                    "Get plenty of rest"
                ],
                "medications": [
                    "Oral rehydration solutions",
                    "Anti-diarrhea medications",
                    "Anti-nausea medications",
                    "Probiotics",
                    "Electrolyte supplements"
                ],
                "prevention": [
                    "Wash hands thoroughly",
                    "Food safety practices",
                    "Clean contaminated surfaces",
                    "Avoid sharing utensils",
                    "Drink bottled water when traveling"
                ],
                "when_to_see_doctor": [
                    "Signs of dehydration",
                    "Fever above 102°F (38.9°C)",
                    "Blood in stool",
                    "Vomiting for more than 24 hours"
                ]
            },
            "Heart Attack": {
                "emergency": True,
                "immediate_actions": [
                    "Call emergency services immediately",
                    "Chew aspirin if available",
                    "Stay calm and rest",
                    "Loosen tight clothing",
                    "Sit or lie down comfortably"
                ],
                "medications": [
                    "Aspirin (emergency)",
                    "Nitroglycerin (if prescribed)",
                    "Beta blockers",
                    "ACE inhibitors",
                    "Statins"
                ],
                "prevention": [
                    "Quit smoking",
                    "Regular exercise",
                    "Heart-healthy diet",
                    "Manage blood pressure",
                    "Control diabetes"
                ],
                "when_to_see_doctor": [
                    "IMMEDIATE EMERGENCY",
                    "Chest pain or discomfort",
                    "Shortness of breath",
                    "Pain in arms, back, neck, jaw",
                    "Cold sweat, nausea, lightheadedness"
                ]
            },
            "Measles": {
                "home_care": [
                    "Rest and isolation",
                    "Plenty of fluids",
                    "Humidifier for cough",
                    "Eye care (clean with warm water)",
                    "Vitamin A supplements"
                ],
                "medications": [
                    "Fever reducers",
                    "Antibiotics for secondary infections",
                    "Vitamin A supplements",
                    "Eye drops",
                    "Pain relievers"
                ],
                "prevention": [
                    "MMR vaccine",
                    "Avoid contact with infected people",
                    "Practice good hygiene",
                    "Boost immune system",
                    "Isolate if infected"
                ],
                "when_to_see_doctor": [
                    "Difficulty breathing",
                    "High fever",
                    "Confusion or irritability",
                    "Signs of pneumonia",
                    "Ear infection symptoms"
                ]
            },
            "Tuberculosis": {
                "home_care": [
                    "Complete full course of treatment",
                    "Cover mouth when coughing",
                    "Ventilate living areas",
                    "Adequate nutrition",
                    "Rest and avoid stress"
                ],
                "medications": [
                    "Isoniazid",
                    "Rifampin",
                    "Ethambutol",
                    "Pyrazinamide",
                    "Directly observed therapy"
                ],
                "prevention": [
                    "BCG vaccine (in some countries)",
                    "Avoid close contact with TB patients",
                    "Good ventilation",
                    "Treat latent TB infection",
                    "Regular screening for high-risk groups"
                ],
                "when_to_see_doctor": [
                    "Persistent cough (3+ weeks)",
                    "Coughing up blood",
                    "Unexplained weight loss",
                    "Night sweats",
                    "Fever and fatigue"
                ]
            },
            "Arthritis": {
                "home_care": [
                    "Regular exercise",
                    "Hot and cold therapy",
                    "Assistive devices",
                    "Weight management",
                    "Gentle stretching"
                ],
                "medications": [
                    "NSAIDs",
                    "Acetaminophen",
                    "Topical pain relievers",
                    "Disease-modifying drugs",
                    "Corticosteroids"
                ],
                "prevention": [
                    "Maintain healthy weight",
                    "Regular exercise",
                    "Avoid joint injuries",
                    "Proper posture",
                    "Eat anti-inflammatory foods"
                ],
                "when_to_see_doctor": [
                    "Joint pain and swelling",
                    "Limited range of motion",
                    "Morning stiffness",
                    "Joint redness and warmth",
                    "Difficulty with daily activities"
                ]
            },
            "Meningitis": {
                "emergency": True,
                "immediate_actions": [
                    "Seek emergency medical care immediately",
                    "Do not delay treatment",
                    "Isolate if contagious",
                    "Stay hydrated",
                    "Rest"
                ],
                "medications": [
                    "Antibiotics (bacterial)",
                    "Antivirals (viral)",
                    "Corticosteroids",
                    "Pain relievers",
                    "Anti-seizure medications"
                ],
                "prevention": [
                    "Meningococcal vaccine",
                    "Hib vaccine",
                    "Pneumococcal vaccine",
                    "Avoid sharing utensils",
                    "Practice good hygiene"
                ],
                "when_to_see_doctor": [
                    "IMMEDIATE EMERGENCY",
                    "Sudden high fever",
                    "Severe headache",
                    "Stiff neck",
                    "Confusion or seizures"
                ]
            },
            "Diabetes": {
                "home_care": [
                    "Monitor blood sugar regularly",
                    "Follow diabetic diet",
                    "Regular exercise",
                    "Foot care daily",
                    "Stress management"
                ],
                "medications": [
                    "Insulin",
                    "Metformin",
                    "Sulfonylureas",
                    "SGLT2 inhibitors",
                    "GLP-1 receptor agonists"
                ],
                "prevention": [
                    "Maintain healthy weight",
                    "Regular physical activity",
                    "Balanced diet",
                    "Regular check-ups",
                    "Avoid smoking"
                ],
                "when_to_see_doctor": [
                    "Blood sugar consistently high",
                    "Signs of ketoacidosis",
                    "Foot problems",
                    "Vision changes",
                    "Frequent infections"
                ]
            }
        }
    
    def create_emergency_symptoms(self):
        return [
            "chest pain",
            "shortness of breath",
            "difficulty breathing",
            "severe headache",
            "confusion",
            "loss of consciousness",
            "seizures",
            "bleeding",
            "suicidal thoughts",
            "overdose"
        ]
    
    def load_or_create_model(self):
        if os.path.exists('medical_model.pkl'):
            self.model = joblib.load('medical_model.pkl')
            self.vectorizer = joblib.load('vectorizer.pkl')
        else:
            self.create_sample_model()
    
    def create_sample_model(self):
        symptoms = [
            "fever cough headache fatigue sore throat",
            "fever cough shortness of breath chest pain",
            "headache nausea vomiting sensitivity to light",
            "abdominal pain diarrhea nausea vomiting",
            "chest pain shortness of breath sweating dizziness",
            "rash itching fever joint pain",
            "fatigue weight loss night sweats cough",
            "joint pain stiffness swelling limited movement",
            "severe headache confusion fever stiff neck",
            "frequent urination increased thirst weight loss"
        ]
        
        diseases = [
            "Common Cold",
            "Pneumonia", 
            "Migraine",
            "Gastroenteritis",
            "Heart Attack",
            "Measles",
            "Tuberculosis",
            "Arthritis",
            "Meningitis",
            "Diabetes"
        ]
        
        self.vectorizer = TfidfVectorizer(max_features=1000)
        X = self.vectorizer.fit_transform(symptoms)
        
        self.model = MultinomialNB()
        self.model.fit(X, diseases)
        
        joblib.dump(self.model, 'medical_model.pkl')
        joblib.dump(self.vectorizer, 'vectorizer.pkl')
    
    def predict_disease(self, symptoms):
        if not symptoms:
            return []
        
        symptoms_text = ' '.join(symptoms.lower().split())
        
        # Check for emergency symptoms
        emergency_detected = self.check_emergency_symptoms(symptoms_text)
        
        X = self.vectorizer.transform([symptoms_text])
        
        probabilities = self.model.predict_proba(X)[0]
        classes = self.model.classes_
        
        results = []
        for i, disease in enumerate(classes):
            if probabilities[i] > 0.05:
                disease_info = self.medical_solutions.get(disease, {})
                results.append({
                    'disease': disease,
                    'probability': round(probabilities[i] * 100, 2),
                    'solutions': disease_info,
                    'is_emergency': disease_info.get('emergency', False)
                })
        
        results.sort(key=lambda x: x['probability'], reverse=True)
        
        # Add emergency warning if detected
        if emergency_detected:
            results.insert(0, {
                'disease': 'EMERGENCY',
                'probability': 100,
                'solutions': {
                    'immediate_actions': [
                        'Call emergency services immediately (911 or local emergency number)',
                        'Do not wait - seek immediate medical attention',
                        'Stay calm and follow emergency operator instructions'
                    ],
                    'when_to_see_doctor': ['IMMEDIATE MEDICAL ATTENTION REQUIRED']
                },
                'is_emergency': True
            })
        
        return results[:5]
    
    def check_emergency_symptoms(self, symptoms_text):
        symptoms_lower = symptoms_text.lower()
        for emergency_symptom in self.emergency_symptoms:
            if emergency_symptom in symptoms_lower:
                return True
        return False

diagnosis_system = MedicalDiagnosisSystem()

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    symptoms = request.form.get('symptoms', '')
    severity = request.form.get('severity', 'moderate')
    duration = request.form.get('duration', 'days')
    age_group = request.form.get('ageGroup', 'adult')
    
    if not symptoms:
        return jsonify({'error': 'Please enter symptoms'})
    
    # Check for emergency conditions
    if severity == 'emergency':
        return jsonify({
            'predictions': [{
                'disease': 'EMERGENCY',
                'probability': 100,
                'solutions': {
                    'immediate_actions': [
                        'Call emergency services immediately (911 or local emergency number)',
                        'Do not wait - seek immediate medical attention',
                        'Stay calm and follow emergency operator instructions'
                    ],
                    'when_to_see_doctor': ['IMMEDIATE MEDICAL ATTENTION REQUIRED']
                },
                'is_emergency': True
            }]
        })
    
    predictions = diagnosis_system.predict_disease(symptoms)
    
    # Add contextual information based on severity, duration, and age
    for pred in predictions:
        if pred.get('solutions'):
            # Adjust recommendations based on severity
            if severity == 'severe':
                if 'when_to_see_doctor' in pred['solutions']:
                    pred['solutions']['when_to_see_doctor'].insert(0, 'Immediate medical consultation recommended due to severity')
            
            # Adjust based on duration
            if duration in ['weeks', 'months']:
                if 'when_to_see_doctor' in pred['solutions']:
                    pred['solutions']['when_to_see_doctor'].insert(0, 'Prolonged symptoms require medical evaluation')
            
            # Age-specific considerations
            if age_group == 'elderly':
                if 'when_to_see_doctor' in pred['solutions']:
                    pred['solutions']['when_to_see_doctor'].insert(0, 'Elderly patients should seek medical advice sooner')
            elif age_group == 'child':
                if 'when_to_see_doctor' in pred['solutions']:
                    pred['solutions']['when_to_see_doctor'].insert(0, 'Children should be evaluated by a pediatrician')
    
    return jsonify({'predictions': predictions})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)

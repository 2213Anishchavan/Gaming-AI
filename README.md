# AI Medical Diagnosis System

An intelligent web application that predicts potential diseases based on user-reported symptoms using machine learning algorithms.

## Features

- **Symptom Analysis**: Input symptoms in natural language
- **Disease Prediction**: AI-powered predictions with confidence scores
- **Interactive Web Interface**: Modern, responsive design with Tailwind CSS
- **Quick Symptom Selection**: Pre-defined common symptoms for easy input
- **Medical Disclaimer**: Built-in safety warnings and disclaimers
- **Real-time Processing**: Fast symptom analysis and results

## Technology Stack

- **Backend**: Flask (Python)
- **Machine Learning**: scikit-learn (Naive Bayes classifier)
- **Frontend**: HTML5, Tailwind CSS, JavaScript
- **Data Processing**: pandas, numpy
- **Model Persistence**: joblib

## Installation

1. Clone the repository or download the files
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

## Usage

1. Start the application:
   ```bash
   python app.py
   ```

2. Open your web browser and go to `http://localhost:5000`

3. Enter your symptoms in the text area or use the quick-add buttons for common symptoms

4. Click "Analyze Symptoms" to get potential disease predictions

## How It Works

1. **Data Processing**: The system uses TF-IDF vectorization to process symptom text
2. **Machine Learning**: A Naive Bayes classifier trained on symptom-disease patterns
3. **Prediction**: Returns top 5 most likely conditions with confidence scores
4. **Safety**: Includes medical disclaimers and recommends professional consultation

## Sample Training Data

The system includes a sample dataset with 10 common conditions:
- Common Cold
- Pneumonia
- Migraine
- Gastroenteritis
- Heart Attack
- Measles
- Tuberculosis
- Arthritis
- Meningitis
- Diabetes

## Important Disclaimer

⚠️ **This system is for educational purposes only and should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of qualified healthcare providers with any questions you may have regarding a medical condition.**

## Customization

### Adding New Diseases

To expand the system with more diseases:

1. Update the `create_sample_model()` method in `app.py`
2. Add new symptom patterns and corresponding diseases
3. Retrain the model by deleting the existing `.pkl` files

### Improving the Model

- Use larger, medically-verified datasets
- Implement more sophisticated ML algorithms
- Add symptom severity and duration parameters
- Include patient demographics (age, gender, medical history)

## File Structure

```
ai-medical-diagnosis/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── templates/
│   └── index.html        # Frontend interface
├── medical_model.pkl     # Trained ML model (auto-generated)
├── vectorizer.pkl        # TF-IDF vectorizer (auto-generated)
└── README.md            # This file
```

## Contributing

When contributing to medical AI systems, ensure:
- Use of medically-verified data sources
- Implementation of proper safety measures
- Clear disclaimers about system limitations
- Regular updates with latest medical research

## License

This project is provided for educational purposes. Please ensure compliance with local regulations when deploying medical-related applications.

## Support

For questions or issues, please refer to the code comments or create an issue in the repository.

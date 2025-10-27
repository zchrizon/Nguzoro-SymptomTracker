// Symptom data and condition database
const symptomData = {
    // Questions to ask the user
    questions: [
        {
            id: 'age',
            text: 'What is your age?',
            type: 'number',
            required: true
        },
        {
            id: 'gender',
            text: 'What is your gender?',
            type: 'select',
            options: ['Male', 'Female', 'Other'],
            required: true
        },
        {
            id: 'mainSymptom',
            text: 'What is your main symptom?',
            type: 'select',
            options: [
                'Headache', 
                'Chest Pain', 
                'Abdominal Pain', 
                'Fever', 
                'Cough', 
                'Shortness of Breath',
                'Fatigue',
                'Nausea/Vomiting',
                'Dizziness',
                'Rash'
            ],
            required: true
        },
        {
            id: 'duration',
            text: 'How long have you had this symptom?',
            type: 'select',
            options: [
                'Less than 24 hours', 
                '1-3 days', 
                '4-7 days', 
                '1-2 weeks', 
                'More than 2 weeks'
            ],
            required: true
        },
        {
            id: 'severity',
            text: 'How would you rate the severity of your symptom?',
            type: 'select',
            options: ['Mild', 'Moderate', 'Severe'],
            required: true
        },
        {
            id: 'additionalSymptoms',
            text: 'Do you have any additional symptoms? (Select all that apply)',
            type: 'multiselect',
            options: [
                'Fever', 
                'Chills', 
                'Fatigue', 
                'Nausea', 
                'Vomiting', 
                'Diarrhea',
                'Sore Throat',
                'Runny Nose',
                'Body Aches',
                'Loss of Taste/Smell',
                'Rash',
                'Swelling',
                'None of the above'
            ],
            required: true
        }
    ],

    // Conditional questions based on main symptom
    conditionalQuestions: {
        'Headache': [
            {
                id: 'headacheType',
                text: 'How would you describe your headache?',
                type: 'select',
                options: ['Throbbing', 'Dull', 'Sharp', 'Pressure', 'Burning'],
                required: true
            },
            {
                id: 'headacheLocation',
                text: 'Where is your headache located?',
                type: 'select',
                options: ['Entire head', 'Front of head', 'Back of head', 'One side only', 'Behind the eyes'],
                required: true
            }
        ],
        'Chest Pain': [
            {
                id: 'chestPainType',
                text: 'How would you describe your chest pain?',
                type: 'select',
                options: ['Sharp', 'Dull', 'Burning', 'Pressure/Squeezing', 'Stabbing'],
                required: true
            },
            {
                id: 'chestPainWorse',
                text: 'Does the pain get worse with:',
                type: 'select',
                options: ['Deep breathing', 'Movement', 'Lying down', 'Exertion/Exercise', 'None of these'],
                required: true
            }
        ],
        'Abdominal Pain': [
            {
                id: 'abdominalLocation',
                text: 'Where in your abdomen is the pain located?',
                type: 'select',
                options: ['Upper right', 'Upper left', 'Lower right', 'Lower left', 'Around the navel', 'All over'],
                required: true
            }
        ],
        'Shortness of Breath': [
            {
                id: 'breathingTrigger',
                text: 'What triggers or worsens your shortness of breath?',
                type: 'select',
                options: ['Exercise/Activity', 'Lying down', 'Stress/Anxiety', 'Exposure to allergens', 'Nothing specific'],
                required: true
            }
        ]
    },

    // Potential conditions database with symptoms and urgency
    conditions: [
        {
            name: 'Common Cold',
            symptoms: ['Cough', 'Runny Nose', 'Sore Throat', 'Fever', 'Fatigue'],
            urgency: 'low',
            advice: 'Rest, stay hydrated, and take over-the-counter cold medications if needed. Seek medical attention if symptoms worsen or persist beyond 10 days.'
        },
        {
            name: 'Influenza (Flu)',
            symptoms: ['Fever', 'Chills', 'Body Aches', 'Fatigue', 'Cough', 'Sore Throat'],
            urgency: 'medium',
            advice: 'Rest, stay hydrated, and take fever reducers. Consider contacting your doctor within 48 hours of symptom onset for antiviral medications.'
        },
        {
            name: 'COVID-19',
            symptoms: ['Fever', 'Cough', 'Shortness of Breath', 'Fatigue', 'Body Aches', 'Loss of Taste/Smell'],
            urgency: 'medium',
            advice: 'Isolate yourself, get tested, and contact your healthcare provider. Seek emergency care if you experience severe breathing difficulty.'
        },
        {
            name: 'Migraine',
            symptoms: ['Headache', 'Nausea', 'Sensitivity to light', 'Throbbing'],
            urgency: 'low',
            advice: 'Rest in a dark, quiet room. Take over-the-counter pain relievers. Consult your doctor if migraines are frequent or severe.'
        },
        {
            name: 'Tension Headache',
            symptoms: ['Headache', 'Dull', 'Pressure', 'Entire head'],
            urgency: 'low',
            advice: 'Try over-the-counter pain relievers, stress management techniques, and ensure adequate rest and hydration.'
        },
        {
            name: 'Sinusitis',
            symptoms: ['Headache', 'Front of head', 'Pressure', 'Runny Nose', 'Congestion'],
            urgency: 'low',
            advice: 'Use saline nasal sprays, over-the-counter decongestants, and pain relievers. See a doctor if symptoms last more than 10 days.'
        },
        {
            name: 'Gastroenteritis',
            symptoms: ['Nausea', 'Vomiting', 'Diarrhea', 'Abdominal Pain', 'Fever'],
            urgency: 'medium',
            advice: 'Stay hydrated, rest, and eat bland foods. Seek medical attention if symptoms are severe or you become dehydrated.'
        },
        {
            name: 'Appendicitis',
            symptoms: ['Abdominal Pain', 'Lower right', 'Nausea', 'Fever'],
            urgency: 'high',
            advice: 'Seek immediate medical attention. This condition may require emergency surgery.'
        },
        {
            name: 'Heart Attack',
            symptoms: ['Chest Pain', 'Pressure/Squeezing', 'Shortness of Breath', 'Nausea', 'Fatigue'],
            urgency: 'high',
            advice: 'Call emergency services (911) immediately. This is a life-threatening emergency.'
        },
        {
            name: 'Angina',
            symptoms: ['Chest Pain', 'Pressure/Squeezing', 'Exertion/Exercise'],
            urgency: 'medium',
            advice: 'Contact your doctor promptly. If this is a new symptom or different from your usual angina, seek immediate medical attention.'
        },
        {
            name: 'Pneumonia',
            symptoms: ['Cough', 'Fever', 'Shortness of Breath', 'Chest Pain', 'Fatigue'],
            urgency: 'medium',
            advice: 'Contact your healthcare provider for evaluation and treatment. Severe symptoms may require hospitalization.'
        },
        {
            name: 'Asthma Exacerbation',
            symptoms: ['Shortness of Breath', 'Cough', 'Wheezing', 'Chest tightness'],
            urgency: 'medium',
            advice: 'Use your rescue inhaler as prescribed. If symptoms don\'t improve quickly, seek medical attention.'
        },
        {
            name: 'Allergic Reaction',
            symptoms: ['Rash', 'Shortness of Breath', 'Swelling'],
            urgency: 'medium',
            advice: 'Take an antihistamine if available. For severe reactions with breathing difficulty or significant swelling, seek emergency care.'
        },
        {
            name: 'Severe Allergic Reaction (Anaphylaxis)',
            symptoms: ['Rash', 'Shortness of Breath', 'Swelling', 'Dizziness'],
            urgency: 'high',
            advice: 'Use an epinephrine auto-injector if available and call emergency services (911) immediately. This is life-threatening.'
        }
    ],

    // Urgency levels and their descriptions
    urgencyLevels: {
        low: {
            title: 'Low Urgency',
            description: 'Your symptoms suggest a condition that can typically be managed at home or through a routine appointment with your healthcare provider.',
            class: 'urgency-low'
        },
        medium: {
            title: 'Medium Urgency',
            description: 'Your symptoms suggest you should contact your healthcare provider within 24-48 hours for evaluation and guidance.',
            class: 'urgency-medium'
        },
        high: {
            title: 'High Urgency',
            description: 'Your symptoms suggest you need immediate medical attention. Please go to the nearest emergency room or call emergency services.',
            class: 'urgency-high'
        }
    }
};
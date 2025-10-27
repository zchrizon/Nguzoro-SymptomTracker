// Main application logic for Dr. Nguzoro Symptom Tracker

// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const questionnaireScreen = document.getElementById('questionnaire-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const backBtn = document.getElementById('back-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionContainer = document.getElementById('question-container');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');

// Application state
let currentQuestionIndex = 0;
let userResponses = {};
let allQuestions = [];

// Initialize the application
function initApp() {
    // Set up event listeners
    startBtn.addEventListener('click', startQuestionnaire);
    backBtn.addEventListener('click', showPreviousQuestion);
    nextBtn.addEventListener('click', handleNextButtonClick);
    restartBtn.addEventListener('click', restartQuestionnaire);
    
    // Initialize with base questions
    allQuestions = [...symptomData.questions];
}

// Start the questionnaire
function startQuestionnaire() {
    welcomeScreen.classList.remove('active');
    questionnaireScreen.classList.add('active');
    currentQuestionIndex = 0;
    userResponses = {};
    
    // Reset questions to base set
    allQuestions = [...symptomData.questions];
    
    showCurrentQuestion();
}

// Display the current question
function showCurrentQuestion() {
    const currentQuestion = allQuestions[currentQuestionIndex];
    
    // Update progress
    const progressPercentage = ((currentQuestionIndex + 1) / allQuestions.length) * 100;
    progressBar.style.width = `${progressPercentage}%`;
    progressText.textContent = `Question ${currentQuestionIndex + 1} of ${allQuestions.length}`;
    
    // Show/hide back button based on position
    backBtn.style.display = currentQuestionIndex === 0 ? 'none' : 'block';
    
    // Create question HTML
    questionContainer.innerHTML = createQuestionHTML(currentQuestion);
    
    // Add event listeners for options if applicable
    if (currentQuestion.type === 'select') {
        const options = questionContainer.querySelectorAll('.option');
        options.forEach(option => {
            option.addEventListener('click', () => {
                options.forEach(opt => opt.classList.remove('selected'));
                option.classList.add('selected');
            });
        });
    }
}

// Create HTML for different question types
function createQuestionHTML(question) {
    let html = `<div class="question"><h3>${question.text}</h3>`;
    
    switch (question.type) {
        case 'number':
            html += `
                <div class="input-group">
                    <input type="number" id="${question.id}" min="0" max="120" value="${userResponses[question.id] || ''}" required>
                </div>
            `;
            break;
            
        case 'select':
            html += `<div class="options">`;
            question.options.forEach(option => {
                const isSelected = userResponses[question.id] === option;
                html += `
                    <div class="option ${isSelected ? 'selected' : ''}" data-value="${option}">
                        ${option}
                    </div>
                `;
            });
            html += `</div>`;
            break;
            
        case 'multiselect':
            html += `<div class="options">`;
            question.options.forEach(option => {
                const isSelected = userResponses[question.id] && userResponses[question.id].includes(option);
                html += `
                    <div class="option ${isSelected ? 'selected' : ''}" data-value="${option}">
                        <input type="checkbox" id="${option}" ${isSelected ? 'checked' : ''}>
                        <label for="${option}">${option}</label>
                    </div>
                `;
            });
            html += `</div>`;
            break;
    }
    
    html += `</div>`;
    return html;
}

// Handle next button click
function handleNextButtonClick() {
    // Validate and save current response
    const currentQuestion = allQuestions[currentQuestionIndex];
    let isValid = true;
    let response;
    
    switch (currentQuestion.type) {
        case 'number':
            const inputElement = document.getElementById(currentQuestion.id);
            response = inputElement.value;
            isValid = inputElement.checkValidity() && response !== '';
            break;
            
        case 'select':
            const selectedOption = questionContainer.querySelector('.option.selected');
            isValid = selectedOption !== null;
            if (isValid) {
                response = selectedOption.getAttribute('data-value');
            }
            break;
            
        case 'multiselect':
            const checkedOptions = questionContainer.querySelectorAll('.option input[type="checkbox"]:checked');
            isValid = checkedOptions.length > 0 || !currentQuestion.required;
            if (isValid) {
                response = Array.from(checkedOptions).map(checkbox => checkbox.id);
            }
            break;
    }
    
    if (!isValid) {
        alert('Please answer the question before proceeding.');
        return;
    }
    
    // Save response
    userResponses[currentQuestion.id] = response;
    
    // Check if we need to add conditional questions based on main symptom
    if (currentQuestion.id === 'mainSymptom' && symptomData.conditionalQuestions[response]) {
        // Insert conditional questions after the current question
        const conditionalQuestions = symptomData.conditionalQuestions[response];
        allQuestions = [
            ...allQuestions.slice(0, currentQuestionIndex + 1),
            ...conditionalQuestions,
            ...allQuestions.slice(currentQuestionIndex + 1)
        ];
    }
    
    // Move to next question or show results
    if (currentQuestionIndex < allQuestions.length - 1) {
        currentQuestionIndex++;
        showCurrentQuestion();
    } else {
        showResults();
    }
}

// Show previous question
function showPreviousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showCurrentQuestion();
    }
}

// Analyze symptoms and show results
function showResults() {
    questionnaireScreen.classList.remove('active');
    resultsScreen.classList.add('active');
    
    // Display user info summary
    const userInfoSummary = document.getElementById('user-info-summary');
    userInfoSummary.innerHTML = `
        <p><strong>Age:</strong> ${userResponses.age}</p>
        <p><strong>Gender:</strong> ${userResponses.gender}</p>
        <p><strong>Main Symptom:</strong> ${userResponses.mainSymptom}</p>
        <p><strong>Duration:</strong> ${userResponses.duration}</p>
        <p><strong>Severity:</strong> ${userResponses.severity}</p>
    `;
    
    // Analyze symptoms and find potential conditions
    const potentialConditions = analyzeSymptomsAndFindConditions();
    
    // Display urgency level
    const highestUrgencyCondition = potentialConditions.reduce((highest, current) => {
        const urgencyRank = { 'low': 1, 'medium': 2, 'high': 3 };
        return urgencyRank[current.urgency] > urgencyRank[highest.urgency] ? current : highest;
    }, { urgency: 'low' });
    
    const urgencyLevel = document.getElementById('urgency-level');
    const urgencyInfo = symptomData.urgencyLevels[highestUrgencyCondition.urgency];
    urgencyLevel.innerHTML = `
        <h4>${urgencyInfo.title}</h4>
        <p>${urgencyInfo.description}</p>
    `;
    urgencyLevel.className = `urgency-level ${urgencyInfo.class}`;
    
    // Display potential conditions
    const conditionsList = document.getElementById('conditions-list');
    conditionsList.innerHTML = '';
    
    potentialConditions.forEach(condition => {
        const listItem = document.createElement('li');
        listItem.textContent = condition.name;
        conditionsList.appendChild(listItem);
    });
    
    // Display recommendations
    const recommendationsText = document.getElementById('recommendations-text');
    if (potentialConditions.length > 0) {
        recommendationsText.textContent = potentialConditions[0].advice;
    } else {
        recommendationsText.textContent = 'Based on the information provided, we cannot determine a specific condition. Please consult with a healthcare professional for proper evaluation.';
    }
}

// Analyze symptoms and find matching conditions
function analyzeSymptomsAndFindConditions() {
    // Get all symptoms from user responses
    let userSymptoms = [userResponses.mainSymptom];
    
    // Add additional symptoms if selected
    if (userResponses.additionalSymptoms && Array.isArray(userResponses.additionalSymptoms)) {
        userSymptoms = [...userSymptoms, ...userResponses.additionalSymptoms.filter(s => s !== 'None of the above')];
    }
    
    // Add conditional question responses as symptoms
    Object.keys(userResponses).forEach(key => {
        if (key.includes('Type') || key.includes('Location') || key.includes('Trigger')) {
            userSymptoms.push(userResponses[key]);
        }
    });
    
    // Find matching conditions
    const matchingConditions = symptomData.conditions.filter(condition => {
        // Calculate how many symptoms match
        const matchingSymptoms = condition.symptoms.filter(symptom => 
            userSymptoms.includes(symptom)
        );
        
        // Require at least 2 matching symptoms or 1 if it's a severe/high urgency condition
        return (matchingSymptoms.length >= 2) || 
               (matchingSymptoms.length >= 1 && condition.urgency === 'high');
    });
    
    // Sort by number of matching symptoms (descending)
    return matchingConditions.sort((a, b) => {
        const aMatches = a.symptoms.filter(symptom => userSymptoms.includes(symptom)).length;
        const bMatches = b.symptoms.filter(symptom => userSymptoms.includes(symptom)).length;
        return bMatches - aMatches;
    });
}

// Restart the questionnaire
function restartQuestionnaire() {
    resultsScreen.classList.remove('active');
    welcomeScreen.classList.add('active');
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);
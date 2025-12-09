// Quiz Application JavaScript
// Author: Kaddouri Oussama

// Global variables
let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;
let hasAnswered = false;

// DOM Elements
const questionCard = document.getElementById('questionCard');
const resultsCard = document.getElementById('resultsCard');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const currentQuestionSpan = document.getElementById('currentQuestion');
const totalQuestionsSpan = document.getElementById('totalQuestions');
const scoreSpan = document.getElementById('score');
const totalSpan = document.getElementById('total');
const progressBar = document.getElementById('progressBar');
const explanationDiv = document.getElementById('explanation');
const explanationText = document.getElementById('explanationText');
const quizMeta = document.getElementById('quizMeta');

// Buttons
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const validateBtn = document.getElementById('validateBtn');
const restartBtn = document.getElementById('restartBtn');

// Initialize quiz on page load
document.addEventListener('DOMContentLoaded', () => {
    loadQuestions();
    setupEventListeners();
});

// Load questions from JSON
async function loadQuestions() {
    try {
        const response = await fetch('questions.json');
        const data = await response.json();

        // Process questions to convert correct_answer text to index
        questions = data.questions.map(q => {
            const correctIndex = q.options.findIndex(opt => opt === q.correct_answer);
            return {
                ...q,
                correct: correctIndex >= 0 ? correctIndex : 0,
                explanation: q.explanation || ''
            };
        });

        // Display metadata if available
        if (data.metadata) {
            quizMeta.textContent = `${data.metadata.subject || 'Algèbre 1'} - ${data.metadata.description || 'Questions à choix multiples'}`;
        } else {
            quizMeta.textContent = `${questions.length} questions disponibles`;
        }

        totalQuestionsSpan.textContent = questions.length;
        totalSpan.textContent = questions.length;

        // Display first question
        displayQuestion();
    } catch (error) {
        console.error('Erreur lors du chargement des questions:', error);
        questionText.textContent = 'Erreur de chargement des questions. Veuillez vérifier le fichier questions.json';
        optionsContainer.innerHTML = `<p class="text-danger">Erreur: ${error.message}</p>`;
    }
}

// Setup event listeners
function setupEventListeners() {
    prevBtn.addEventListener('click', previousQuestion);
    nextBtn.addEventListener('click', nextQuestion);
    validateBtn.addEventListener('click', validateAnswer);
    restartBtn.addEventListener('click', restartQuiz);
}

// Display current question
function displayQuestion() {
    if (questions.length === 0) return;

    const question = questions[currentQuestionIndex];

    // Update question text
    questionText.textContent = question.question;

    // Update progress
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    updateProgressBar();

    // Clear options container
    optionsContainer.innerHTML = '';

    // Create option buttons
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.setAttribute('data-index', index);

        button.addEventListener('click', () => selectOption(index));

        optionsContainer.appendChild(button);
    });

    // Hide explanation
    explanationDiv.style.display = 'none';

    // Update button states
    updateButtonStates();

    // Reset answer state
    hasAnswered = false;
    selectedAnswer = null;
}

// Select an option
function selectOption(index) {
    if (hasAnswered) return;

    selectedAnswer = index;

    // Remove selected class from all options
    const allOptions = document.querySelectorAll('.option-btn');
    allOptions.forEach(btn => btn.classList.remove('selected'));

    // Add selected class to clicked option
    allOptions[index].classList.add('selected');

    // Enable validate button
    validateBtn.disabled = false;
}

// Validate answer
function validateAnswer() {
    if (selectedAnswer === null || hasAnswered) return;

    const question = questions[currentQuestionIndex];
    const allOptions = document.querySelectorAll('.option-btn');

    hasAnswered = true;

    // Disable all options
    allOptions.forEach(btn => {
        btn.classList.add('disabled');
    });

    // Check if answer is correct
    if (selectedAnswer === question.correct) {
        allOptions[selectedAnswer].classList.remove('selected');
        allOptions[selectedAnswer].classList.add('correct');
        score++;
        scoreSpan.textContent = score;
    } else {
        allOptions[selectedAnswer].classList.remove('selected');
        allOptions[selectedAnswer].classList.add('incorrect');
        allOptions[question.correct].classList.add('correct');
    }

    // Show explanation
    if (question.explanation) {
        explanationText.textContent = question.explanation;
        explanationDiv.style.display = 'block';
    }

    // Update button states
    validateBtn.disabled = true;
    nextBtn.disabled = false;
}

// Previous question
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
}

// Next question
function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    } else {
        // Quiz finished
        showResults();
    }
}

// Update button states
function updateButtonStates() {
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.disabled = !hasAnswered;
    validateBtn.disabled = selectedAnswer === null;
}

// Update progress bar
function updateProgressBar() {
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressBar.style.width = progress + '%';
}

// Show results
function showResults() {
    questionCard.style.display = 'none';
    resultsCard.style.display = 'block';

    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalTotal').textContent = questions.length;

    // Calculate percentage
    const percentage = (score / questions.length) * 100;

    // Display motivational message
    let message = '';
    let icon = document.querySelector('.result-icon i');

    if (percentage === 100) {
        message = '🎉 Parfait ! Vous maîtrisez parfaitement le sujet !';
        icon.className = 'fas fa-trophy';
        icon.style.color = '#d4af37';
    } else if (percentage >= 80) {
        message = '👏 Excellent travail ! Continuez sur cette lancée !';
        icon.className = 'fas fa-medal';
        icon.style.color = '#d4af37';
    } else if (percentage >= 60) {
        message = '👍 Bon travail ! Encore quelques efforts et ce sera parfait !';
        icon.className = 'fas fa-star';
        icon.style.color = '#f39c12';
    } else if (percentage >= 40) {
        message = '📚 Pas mal, mais il faut encore réviser certains concepts.';
        icon.className = 'fas fa-book';
        icon.style.color = '#3498db';
    } else {
        message = '💪 Ne vous découragez pas ! Révisez et réessayez !';
        icon.className = 'fas fa-redo';
        icon.style.color = '#e74c3c';
    }

    document.getElementById('resultMessage').textContent = message;
}

// Restart quiz
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    hasAnswered = false;

    scoreSpan.textContent = '0';

    questionCard.style.display = 'block';
    resultsCard.style.display = 'none';

    displayQuestion();
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !validateBtn.disabled) {
        validateAnswer();
    } else if (e.key === 'ArrowRight' && !nextBtn.disabled) {
        nextQuestion();
    } else if (e.key === 'ArrowLeft' && !prevBtn.disabled) {
        previousQuestion();
    } else if (e.key >= '1' && e.key <= '4' && !hasAnswered) {
        const optionIndex = parseInt(e.key) - 1;
        if (optionIndex < questions[currentQuestionIndex].options.length) {
            selectOption(optionIndex);
        }
    }
});

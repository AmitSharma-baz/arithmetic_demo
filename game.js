console.log("Game.js loaded successfully");

// Game State
let state = {
    totalQuestions: 100,
    currentQuestionIndex: 0,
    correctCount: 0,
    currentMode: '',
    currentAnswer: '',
    currentQuestion: null,
    isProcessing: false
};

// Error handling to help debug
window.onerror = function(msg, url, line) {
    console.error("Error: " + msg + "\nLine: " + line);
    return false;
};

// UI Elements
const selectionView = document.getElementById('selection-view');
const gameView = document.getElementById('game-view');
const resultsView = document.getElementById('results-view');
const gameCard = document.getElementById('game-card');
const questionDisplay = document.getElementById('question-display');
const answerInput = document.getElementById('answer-input');
const scoreVal = document.getElementById('score-val');
const correctVal = document.getElementById('correct-val');
const modeIndicator = document.getElementById('mode-indicator');
const progressBar = document.getElementById('progress-bar');
const finalScore = document.getElementById('final-score');
const resultsMessage = document.getElementById('results-message');
const feedbackText = document.getElementById('feedback-text');

// Start Game
function startGame(mode) {
    console.log("Starting game mode:", mode);
    state.currentMode = mode;
    state.currentQuestionIndex = 0;
    state.correctCount = 0;
    state.isProcessing = false;
    updateStats();
    
    selectionView.style.display = 'none';
    resultsView.style.display = 'none';
    gameView.style.display = 'block';
    if (feedbackText) feedbackText.innerText = "";
    
    generateQuestion();
}

function showSelection() {
    selectionView.style.display = 'block';
    gameView.style.display = 'none';
    resultsView.style.display = 'none';
}

// Question Generation
function generateQuestion() {
    let q = {};
    const modeName = state.currentMode === 'mix' ? "Mix Master" : state.currentMode.charAt(0).toUpperCase() + state.currentMode.slice(1);
    if (modeIndicator) modeIndicator.innerText = `Mission: ${modeName}`;

    switch(state.currentMode) {
        case 'addition':
            q = generateAddition();
            break;
        case 'subtraction':
            q = generateSubtraction();
            break;
        case 'multiplication':
            q = generateMultiplication();
            break;
        case 'division':
            q = generateDivision();
            break;
        case 'mix':
            q = generateMix();
            break;
        default:
            console.error("Unknown mode:", state.currentMode);
            return;
    }

    state.currentQuestion = q;
    state.currentAnswer = q.answer;
    if (questionDisplay) questionDisplay.innerHTML = q.display;
    if (answerInput) {
        answerInput.value = '';
        answerInput.focus();
    }
    state.isProcessing = false;
}

function generateAddition() {
    const n1 = Math.floor(Math.random() * 50);
    const n2 = Math.floor(Math.random() * 50);
    return {
        display: `${n1} + ${n2} = ?`,
        answer: (n1 + n2).toString()
    };
}

function generateSubtraction() {
    const n1 = Math.floor(Math.random() * 50) + 10;
    const n2 = Math.floor(Math.random() * n1);
    return {
        display: `${n1} - ${n2} = ?`,
        answer: (n1 - n2).toString()
    };
}

function generateMultiplication() {
    const n1 = Math.floor(Math.random() * 12) + 1;
    const n2 = Math.floor(Math.random() * 12) + 1;
    return {
        display: `${n1} × ${n2} = ?`,
        answer: (n1 * n2).toString()
    };
}

function generateDivision() {
    const n2 = Math.floor(Math.random() * 10) + 1;
    const ans = Math.floor(Math.random() * 10) + 1;
    const n1 = n2 * ans;
    return {
        display: `${n1} ÷ ${n2} = ?`,
        answer: ans.toString()
    };
}

function generateMix() {
    const modes = ['addition', 'subtraction', 'multiplication', 'division'];
    const randomMode = modes[Math.floor(Math.random() * modes.length)];
    switch(randomMode) {
        case 'addition': return generateAddition();
        case 'subtraction': return generateSubtraction();
        case 'multiplication': return generateMultiplication();
        case 'division': return generateDivision();
    }
}

// Interactions
function checkAnswer() {
    if (state.isProcessing) return;
    
    const userVal = answerInput.value.trim();
    if (userVal === "") return;

    state.isProcessing = true;
    state.currentQuestionIndex++;

    if (userVal === state.currentAnswer) {
        state.correctCount++;
        handleFeedback(true);
    } else {
        handleFeedback(false);
    }

    updateStats();

    if (state.currentQuestionIndex >= state.totalQuestions) {
        setTimeout(showResults, 1000);
    } else {
        setTimeout(generateQuestion, 1000);
    }
    
    // Maintain focus even during transition
    answerInput.focus();
}

function handleFeedback(isCorrect) {
    if (isCorrect) {
        if (feedbackText) {
            feedbackText.innerText = "Correct! 🌟";
            feedbackText.style.color = "var(--success)";
        }
        gameCard.classList.add('success-glow');
        setTimeout(() => gameCard.classList.remove('success-glow'), 600);
    } else {
        if (feedbackText) {
            feedbackText.innerText = `Wrong! The answer was ${state.currentAnswer}.`;
            feedbackText.style.color = "var(--error)";
        }
        gameCard.classList.add('shake');
        setTimeout(() => gameCard.classList.remove('shake'), 400);
        
        // Allow immediate retry if they haven't finished the 100 questions
        state.isProcessing = false;
        answerInput.value = '';
        answerInput.focus();
    }
}

function refreshQuestion() {
    if (state.isProcessing) return;
    if (feedbackText) {
        feedbackText.innerText = "New numbers generated!";
        feedbackText.style.color = "var(--primary)";
    }
    generateQuestion();
}

function showResults() {
    gameView.style.display = 'none';
    resultsView.style.display = 'block';
    if (finalScore) finalScore.innerText = `${state.correctCount}/${state.totalQuestions}`;
    
    if (state.correctCount >= 90) {
        if (resultsMessage) resultsMessage.innerText = "Wow! You're a Math Genius! 🌟";
    } else if (state.correctCount >= 70) {
        if (resultsMessage) resultsMessage.innerText = "Great job! You're getting really good! 🚀";
    } else {
        if (resultsMessage) resultsMessage.innerText = "Keep practicing! You can do it! 💪";
    }
}

function updateStats() {
    const displayIndex = Math.min(state.currentQuestionIndex, state.totalQuestions);
    if (scoreVal) scoreVal.innerText = `${displayIndex}/${state.totalQuestions}`;
    if (correctVal) correctVal.innerText = state.correctCount;
    const progress = (displayIndex / state.totalQuestions) * 100;
    if (progressBar) progressBar.style.width = `${progress}%`;
}

// Enter key support
if (answerInput) {
    answerInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    });
}

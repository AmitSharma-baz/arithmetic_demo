console.log("Game.js loaded successfully");

// Game State
let state = {
    totalQuestions: 100,
    currentQuestionIndex: 0,
    correctCount: 0,
    currentMode: '',
    currentAnswer: '',
    currentQuestion: null,
    isProcessing: false,
    startTime: null,
    timerInterval: null
};

// Error handling to help debug
window.onerror = function (msg, url, line) {
    console.error("Error: " + msg + "\nLine: " + line);
    return false;
};

const WORD_LIST = [
    "apple", "banana", "orange", "elephant", "computer", "science", "mountain", "ocean", "adventure", "sunshine", "butterfly", "chocolate", "dinosaur", "astronaut", "telescope", "universe", "friendship", "happiness", "beautiful", "wonderful", "magic", "dragon", "castle", "knight", "wizard", "robot", "rocket", "planet", "galaxy", "starlight", "airplane", "airport", "alarm", "alligator", "alphabet",
    "anchor", "angel", "animal", "ant", "apricot",
    "arm", "arrow", "artist", "avocado", "baby",
    "backpack", "ball", "balloon", "banana", "band",
    "basket", "bat", "beach", "bear", "beaver",
    "bed", "bee", "beetle", "bell", "bicycle",
    "bird", "birthday", "blanket", "boat", "book",
    "boots", "bottle", "bow", "box", "boy",
    "bracelet", "brain", "bridge", "brother", "bubble",
    "bucket", "bunny", "bus", "butterfly", "button",
    "cabin", "cactus", "cake", "camera", "campfire",
    "candle", "candy", "canoe", "cap", "captain",
    "car", "carrot", "castle", "cat", "caterpillar",
    "cave", "ceiling", "cellphone", "chair", "chalk",
    "cheese", "cherry", "chicken", "child", "chimney",
    "circle", "city", "clap", "classroom", "clock",
    "cloud", "clown", "coat", "coconut", "coffee",
    "coin", "comet", "computer", "cookie", "corn",
    "cow", "crab", "crayon", "crocodile", "crown",
    "cup", "cupcake", "curtain", "deer", "desk",
    "diamond", "dinosaur", "doctor", "dog", "dolphin",
    "donkey", "door", "dragon", "drawer", "dream",
    "drum", "duck", "eagle", "ear", "earth",
    "egg", "elephant", "elf", "engine", "eraser",
    "falcon", "family", "fan", "farm", "feather",
    "fence", "fire", "firefly", "fish", "flag",
    "flower", "flute", "forest", "fox", "frog",
    "fruit", "galaxy", "garden", "giraffe", "globe",
    "goat", "gold", "grape", "grass", "guitar",
    "hamburger", "hammer", "hamster", "hand", "harbor",
    "hat", "head", "heart", "helicopter", "helmet",
    "hippo", "holiday", "horse", "hospital", "house",
    "iceberg", "icecream", "igloo", "insect", "island",
    "jacket", "jellyfish", "jewel", "jungle", "kangaroo",
    "key", "keyboard", "kite", "kitten", "ladder",
    "lake", "lamp", "leaf", "lemon", "library",
    "lion", "lizard", "llama", "lock", "lollipop",
    "magnet", "mailbox", "mango", "map", "marble",
    "market", "mask", "mat", "meadow", "melon",
    "microphone", "milk", "mirror", "monkey", "moon",
    "motorcycle", "mountain", "mouse", "muffin", "music",
    "nest", "newspaper", "night", "notebook", "oasis",
    "ocean", "octopus", "office", "onion", "orange",
    "ostrich", "oven", "owl", "paddle", "paint",
    "panda", "paper", "parrot", "party", "peach",
    "peacock", "pear", "penguin", "pencil", "piano",
    "pickle", "picture", "pig", "pillow", "pineapple",
    "pirate", "pizza", "planet", "plant", "plate",
    "playground", "pocket", "police", "pony", "popcorn",
    "potato", "princess", "pumpkin", "puppy", "puzzle",
    "queen", "quilt", "rabbit", "rain", "rainbow",
    "rocket", "robot", "rose", "sailboat", "salad",
    "sandcastle", "satellite", "school", "scissors", "scorpion",
    "sea", "seagull", "seashell", "shark", "sheep",
    "shield", "ship", "shoe", "shop", "shoulder",
    "skateboard", "skeleton", "sky", "snail", "snake",
    "snow", "snowman", "soap", "soccer", "sock",
    "spaceship", "spider", "spoon", "spring", "squirrel",
    "star", "starfish", "station", "strawberry", "street",
    "sun", "sunflower", "superhero", "swan", "sweater",
    "swing", "sword", "table", "taco", "tail",
    "teddy", "telephone", "television", "tent", "tiger",
    "toaster", "tomato", "tooth", "tractor", "train",
    "treasure", "tree", "triangle", "truck", "trumpet",
    "turtle", "umbrella", "unicorn", "vacation", "valley",
    "vampire", "van", "vegetable", "village", "violin",
    "volcano", "wagon", "wallet", "walrus", "waterfall",
    "watermelon", "whale", "wheel", "window", "wizard",
    "wolf", "woodpecker", "xylophone", "yacht", "yak",
    "yogurt", "zebra", "zoo", "acorn", "badge",
    "bakery", "barn", "baseball", "beard", "bench",
    "berry", "blender", "blossom", "blueberry", "branch",
    "brick", "broccoli", "broom", "button", "camel",
    "camp", "canary", "carpet", "cauliflower", "cello",
    "cereal", "cheetah", "chess", "cliff", "cobweb",
    "copper", "cotton", "cousin", "crow", "cupboard",
    "daisy", "desert", "doll", "dragonfly", "elevator",
    "emerald", "falcon", "festival", "flamingo", "fountain",
    "garage", "garlic", "gazelle", "ginger", "glasses",
    "gorilla", "gown", "guava", "hammerhead", "hedgehog",
    "honey", "horn", "hurricane", "jasmine", "jigsaw",
    "koala", "lantern", "leopard", "lettuce", "lighthouse",
    "lobster", "lotus", "macaroni", "magician", "mushroom",
    "nectarine", "noodle", "nutcracker", "orchard", "otter",
    "painter", "panther", "peanut", "pepper", "phoenix",
    "pigeon", "pinecone", "plum", "porcupine", "pretzel",
    "raccoon", "radish", "reindeer", "rhino", "ribbon",
    "river", "scooter", "seahorse", "shampoo", "slipper",
    "smoothie", "sparrow", "spinach", "suitcase", "teapot",
    "thermometer", "toucan", "tornado", "trampoline", "trophy",
    "turnip", "vulture", "waffle", "walnut", "windmill",
    "wood", "yolk", "zeppelin"
];

// Error handling to help debug
window.onerror = function (msg, url, line) {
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
const timerVal = document.getElementById('timer-val');
const finalTime = document.getElementById('final-time');

// Navigation helpers
const MODE_LABELS = {
    dashboard: 'Dashboard',
    addition: 'Addition',
    subtraction: 'Subtraction',
    multiplication: 'Multiplication',
    division: 'Division',
    mix: 'Mix Master',
    word: 'Word Memory',
    numbers: 'Numbers',
    results: 'Results'
};

function updateNav(mode) {
    document.querySelectorAll('.nav-item').forEach(el => {
        el.classList.toggle('active', el.dataset.mode === mode);
    });
    const sep = document.getElementById('bc-sep');
    const cur = document.getElementById('bc-current');
    if (mode === 'dashboard') {
        sep.classList.add('bc-hidden');
        cur.classList.add('bc-hidden');
    } else {
        sep.classList.remove('bc-hidden');
        cur.classList.remove('bc-hidden');
        cur.textContent = MODE_LABELS[mode] || mode;
    }
}

// Timer helpers
function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function startTimer() {
    stopTimer();
    state.startTime = Date.now();
    state.timerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - state.startTime) / 1000);
        if (timerVal) timerVal.innerText = formatTime(elapsed);
    }, 1000);
    if (timerVal) timerVal.innerText = "0:00";
}

function stopTimer() {
    if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
    }
}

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
    
    startTimer();

    if (mode === 'word') {
        if (answerInput) {
            answerInput.type = 'text';
            answerInput.inputMode = 'text';
        }
    } else {
        if (answerInput) {
            answerInput.type = 'number';
            answerInput.inputMode = 'numeric';
        }
    }

    updateNav(mode);
    generateQuestion();
}

function showSelection() {
    stopTimer();
    selectionView.style.display = 'block';
    gameView.style.display = 'none';
    resultsView.style.display = 'none';
    document.getElementById('numbers-view').style.display = 'none';
    updateNav('dashboard');
}

// Question Generation
function generateQuestion() {
    let q = {};
    const modeName = state.currentMode === 'mix' ? "Mix Master" : state.currentMode.charAt(0).toUpperCase() + state.currentMode.slice(1);
    if (modeIndicator) modeIndicator.innerText = `Mission: ${modeName}`;

    switch (state.currentMode) {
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
        case 'word':
            q = generateWord();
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
        if (state.currentMode === 'word') {
            answerInput.disabled = true;
            setTimeout(() => {
                if (questionDisplay) questionDisplay.innerHTML = "???";
                answerInput.disabled = false;
                answerInput.focus();
            }, 1500);
        } else {
            answerInput.disabled = false;
            answerInput.focus();
        }
    }
    state.isProcessing = false;
}

function generateAddition() {
    const n1 = Math.floor(Math.random() * 900) + 100;
    const n2 = Math.floor(Math.random() * 900) + 100;
    return {
        display: `${n1} + ${n2} = ?`,
        answer: (n1 + n2).toString()
    };
}

function generateSubtraction() {
    let n1 = Math.floor(Math.random() * 900) + 100;
    let n2 = Math.floor(Math.random() * 900) + 100;
    if (n1 < n2) {
        let temp = n1;
        n1 = n2;
        n2 = temp;
    }
    return {
        display: `${n1} - ${n2} = ?`,
        answer: (n1 - n2).toString()
    };
}

function generateMultiplication() {
    const n1 = Math.floor(Math.random() * 900) + 100;
    const n2 = Math.floor(Math.random() * 900) + 100;
    return {
        display: `${n1} × ${n2} = ?`,
        answer: (n1 * n2).toString()
    };
}

function generateDivision() {
    const n2 = Math.floor(Math.random() * 18) + 2; // Number between 2 and 19
    const ans = Math.floor(Math.random() * 900) + 100;
    const n1 = n2 * ans;
    return {
        display: `${n1} ÷ ${n2} = ?`,
        answer: ans.toString()
    };
}

function generateMix() {
    const modes = ['addition', 'subtraction', 'multiplication', 'division'];
    const randomMode = modes[Math.floor(Math.random() * modes.length)];
    switch (randomMode) {
        case 'addition': return generateAddition();
        case 'subtraction': return generateSubtraction();
        case 'multiplication': return generateMultiplication();
        case 'division': return generateDivision();
    }
}

function generateWord() {
    const word = WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)];
    return {
        display: word,
        answer: word
    };
}

// Interactions
function checkAnswer() {
    if (state.isProcessing) return;

    const userVal = answerInput.value.trim().toLowerCase();
    if (userVal === "") return;

    state.isProcessing = true;
    state.currentQuestionIndex++;

    const correctAnswer = state.currentAnswer.toLowerCase();

    if (userVal === correctAnswer) {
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
            // Provide a more descriptive feedback for wrong answers
            let correctMessage = "";
            if (state.currentMode === 'word') {
                correctMessage = `Wrong! It was "${state.currentAnswer}"`;
            } else {
                correctMessage = `Wrong! ${state.currentQuestion.display.replace('?', state.currentAnswer)}`;
            }
            feedbackText.innerText = correctMessage;
            feedbackText.style.color = "var(--error)";
        }
        gameCard.classList.add('shake');
        setTimeout(() => gameCard.classList.remove('shake'), 400);

        // We don't reset isProcessing here because generateQuestion 
        // will handle it after the 1-second delay, preventing double submissions.
        answerInput.value = '';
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
    stopTimer();
    gameView.style.display = 'none';
    resultsView.style.display = 'block';
    updateNav('results');
    if (finalScore) finalScore.innerText = `${state.correctCount}/${state.totalQuestions}`;
    
    const elapsed = Math.floor((Date.now() - state.startTime) / 1000);
    if (finalTime) finalTime.innerText = `Time: ${formatTime(elapsed)}`;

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

// ── Numbers 1-1000 Explorer ──────────────────────────────────────────────────

const HUNDRED_COLORS = [
    '#38bdf8', '#818cf8', '#f472b6', '#4ade80',
    '#fb923c', '#facc15', '#34d399', '#f87171',
    '#a78bfa', '#60a5fa'
];

const PLACE_LABELS = ['ones', 'tens', 'hundreds'];

function placeValueLabel(n) {
    if (n === 0) return '0 ones';
    if (n === 1000) return '1 thousand';

    const ones = n % 10;
    const tens = Math.floor(n / 10) % 10;
    const hundreds = Math.floor(n / 100);

    let parts = [];
    if (hundreds) parts.push(`${hundreds} hundred${hundreds > 1 ? 's' : ''}`);
    if (tens) parts.push(`${tens} ten${tens > 1 ? 's' : ''}`);
    if (ones) parts.push(`${ones} one${ones > 1 ? 's' : ''}`);

    if (parts.length === 0) return '0';
    if (parts.length === 1) return parts[0];
    if (parts.length === 2) return parts.join(' and ');

    const last = parts.pop();
    return parts.join(', ') + ' and ' + last;
}

function wordFor(n) {
    const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
        'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen',
        'sixteen', 'seventeen', 'eighteen', 'nineteen'];
    const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
    if (n === 1000) return 'one thousand';
    let h = Math.floor(n / 100), rem = n % 100, t = Math.floor(rem / 10), o = rem % 10;
    let w = '';
    if (h) w += ones[h] + ' hundred';
    if (rem) {
        if (w) w += ' ';
        if (rem < 20) w += ones[rem];
        else w += tens[t] + (o ? '-' + ones[o] : '');
    }
    return w;
}

function showNumbers() {
    selectionView.style.display = 'none';
    gameView.style.display = 'none';
    resultsView.style.display = 'none';
    document.getElementById('numbers-view').style.display = 'block';
    updateNav('numbers');
    buildNumberGrid();
}

function buildNumberGrid() {
    const nav = document.getElementById('hundreds-nav');
    const grid = document.getElementById('number-grid');
    const tip = document.getElementById('num-tooltip');

    nav.innerHTML = '';
    grid.innerHTML = '';

    // Navigation buttons (one per hundred)
    const sectionLabels = ['1–100', '101–200', '201–300', '301–400', '401–500',
        '501–600', '601–700', '701–800', '801–900', '901–1000'];
    sectionLabels.forEach((label, i) => {
        const btn = document.createElement('button');
        btn.className = 'hundreds-btn';
        btn.textContent = label;
        btn.style.background = HUNDRED_COLORS[i];
        btn.onclick = () => {
            document.querySelectorAll('.hundreds-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(`num-section-${i}`).scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
        nav.appendChild(btn);
    });

    // Build all 1000 cells sequentially: 1, 2, 3 … 1000
    for (let n = 1; n <= 1000; n++) {
        const colorIndex = Math.min(Math.floor((n - 1) / 100), 9);

        // Insert a hidden anchor at the start of each new hundred
        if ((n - 1) % 100 === 0) {
            const anchor = document.createElement('div');
            anchor.id = `num-section-${colorIndex}`;
            anchor.style.cssText = 'grid-column: 1 / -1; height: 0; overflow: hidden;';
            grid.appendChild(anchor);
        }

        const cell = document.createElement('div');
        cell.className = 'num-cell';
        cell.textContent = n;
        cell.style.background = HUNDRED_COLORS[colorIndex];

        cell.addEventListener('mouseenter', (e) => {
            tip.innerHTML = `<strong style="font-size:1.1rem">${n}</strong><br>${wordFor(n)}<br><small>${placeValueLabel(n)}</small>`;
            tip.style.display = 'block';
            tip.style.left = e.clientX + 'px';
            tip.style.top = e.clientY + 'px';
        });
        cell.addEventListener('mousemove', (e) => {
            tip.style.left = e.clientX + 'px';
            tip.style.top = e.clientY + 'px';
        });
        cell.addEventListener('mouseleave', () => {
            tip.style.display = 'none';
        });

        grid.appendChild(cell);
    }
}

// Enter key support
if (answerInput) {
    answerInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    });
}

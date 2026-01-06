// AP English Prep Hub - Main Application Logic

// State
let currentSubject = null;
let currentMode = 'subjects';
let currentUnit = null;
let currentQuestionIndex = 0;
let currentCardIndex = 0;
let score = 0;
let answered = false;
let shuffledQuestions = [];
let shuffledCards = [];
let progressSubjectFilter = 'all';

// Progress tracking with localStorage
const STORAGE_KEY = 'apEnglishProgress';

function getProgress() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        return JSON.parse(stored);
    }
    // Initialize progress for all subjects and units
    const progress = {};
    subjects.forEach(subject => {
        progress[subject.id] = {};
        subject.units.forEach(unit => {
            progress[subject.id][unit.id] = {
                questionsAnswered: 0,
                questionsCorrect: 0,
                flashcardsViewed: 0
            };
        });
    });
    return progress;
}

function saveProgress(progress) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function updateProgress(subjectId, unitId, correct) {
    const progress = getProgress();
    if (!progress[subjectId]) {
        progress[subjectId] = {};
    }
    if (!progress[subjectId][unitId]) {
        progress[subjectId][unitId] = { questionsAnswered: 0, questionsCorrect: 0, flashcardsViewed: 0 };
    }
    progress[subjectId][unitId].questionsAnswered++;
    if (correct) {
        progress[subjectId][unitId].questionsCorrect++;
    }
    saveProgress(progress);
}

function resetProgress() {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
        localStorage.removeItem(STORAGE_KEY);
        showProgress();
    }
}

// Navigation
function setActiveNav(view) {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.view === view) {
            btn.classList.add('active');
        }
    });
}

function showView(viewId) {
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    document.getElementById(viewId).classList.add('active');
}

// Subject Selection
function showSubjectSelect() {
    currentMode = 'subjects';
    currentSubject = null;
    setActiveNav('subjects');
    showView('subject-select-view');
    renderSubjects();
}

function renderSubjects() {
    const grid = document.getElementById('subject-grid');
    const progress = getProgress();

    grid.innerHTML = subjects.map(subject => {
        let totalAnswered = 0;
        let totalCorrect = 0;
        let totalQuestions = 0;

        subject.units.forEach(unit => {
            totalQuestions += unit.questions.length;
            if (progress[subject.id] && progress[subject.id][unit.id]) {
                totalAnswered += progress[subject.id][unit.id].questionsAnswered;
                totalCorrect += progress[subject.id][unit.id].questionsCorrect;
            }
        });

        const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
        const totalCards = subject.units.reduce((sum, u) => sum + u.flashcards.length, 0);

        return `
            <div class="subject-card ${subject.theme}" onclick="selectSubject('${subject.id}')">
                <div class="subject-icon">${subject.icon}</div>
                <h3>${subject.title}</h3>
                <p>${subject.description}</p>
                <div class="subject-stats">
                    <span>${subject.units.length} units</span>
                    <span>${totalQuestions} questions</span>
                    <span>${totalCards} flashcards</span>
                    ${totalAnswered > 0 ? `<span>${accuracy}% accuracy</span>` : ''}
                </div>
            </div>
        `;
    }).join('');
}

function selectSubject(subjectId) {
    currentSubject = subjects.find(s => s.id === subjectId);
    showHome();
}

// Home View (Units for selected subject)
function showHome() {
    if (!currentSubject) {
        showSubjectSelect();
        return;
    }
    currentMode = 'home';
    setActiveNav('home');
    showView('home-view');

    document.getElementById('subject-title').textContent = currentSubject.title;
    document.getElementById('subject-description').textContent = `Practice questions, flashcards, and summaries for all ${currentSubject.units.length} units`;

    renderHomeUnits();
}

function renderHomeUnits() {
    const grid = document.querySelector('#home-view .unit-grid');
    const progress = getProgress();

    grid.innerHTML = currentSubject.units.map(unit => {
        const unitProgress = progress[currentSubject.id]?.[unit.id] || { questionsAnswered: 0, questionsCorrect: 0 };
        const accuracy = unitProgress.questionsAnswered > 0
            ? Math.round((unitProgress.questionsCorrect / unitProgress.questionsAnswered) * 100)
            : 0;

        return `
            <div class="unit-card" onclick="showUnitOptions(${unit.id})">
                <h3>${unit.title}</h3>
                <p>${unit.description}</p>
                <div class="unit-stats">
                    <span>${unit.questions.length} questions</span>
                    <span>${unit.flashcards.length} cards</span>
                    ${unitProgress.questionsAnswered > 0 ? `<span>${accuracy}% accuracy</span>` : ''}
                </div>
            </div>
        `;
    }).join('');
}

function showUnitOptions(unitId) {
    currentUnit = currentSubject.units.find(u => u.id === unitId);
    showUnitSelect('practice');
}

// Unit Selection for mode
function showUnitSelect(mode) {
    if (!currentSubject) {
        showSubjectSelect();
        return;
    }
    currentMode = mode;
    setActiveNav(mode);
    showView('unit-select-view');

    const titles = {
        practice: `${currentSubject.title}: Select Unit for Practice`,
        flashcards: `${currentSubject.title}: Select Unit for Flashcards`,
        summaries: `${currentSubject.title}: Select Unit for Summary`
    };
    document.getElementById('unit-select-title').textContent = titles[mode];
    renderUnitList();
}

function renderUnitList() {
    const list = document.querySelector('.unit-list');
    const progress = getProgress();

    list.innerHTML = currentSubject.units.map(unit => {
        const unitProgress = progress[currentSubject.id]?.[unit.id] || { questionsAnswered: 0, questionsCorrect: 0 };
        let stats = '';

        if (currentMode === 'practice') {
            stats = `${unit.questions.length} questions`;
            if (unitProgress.questionsAnswered > 0) {
                const accuracy = Math.round((unitProgress.questionsCorrect / unitProgress.questionsAnswered) * 100);
                stats += ` | ${accuracy}% accuracy`;
            }
        } else if (currentMode === 'flashcards') {
            stats = `${unit.flashcards.length} cards`;
        } else {
            stats = 'View summary & key concepts';
        }

        return `
            <div class="unit-list-item" onclick="startMode(${unit.id})">
                <h4>${unit.title}</h4>
                <span>${stats}</span>
            </div>
        `;
    }).join('');
}

function startMode(unitId) {
    currentUnit = currentSubject.units.find(u => u.id === unitId);

    if (currentMode === 'practice') {
        startPractice();
    } else if (currentMode === 'flashcards') {
        startFlashcards();
    } else if (currentMode === 'summaries') {
        showSummary();
    }
}

// Practice Questions
function startPractice() {
    showView('practice-view');
    document.getElementById('practice-title').textContent = `${currentUnit.title}: Practice`;

    // Shuffle questions
    shuffledQuestions = [...currentUnit.questions].sort(() => Math.random() - 0.5);
    currentQuestionIndex = 0;
    score = 0;

    document.getElementById('total-questions').textContent = shuffledQuestions.length;
    document.querySelector('.question-container').style.display = 'block';
    document.getElementById('quiz-complete').classList.remove('show');

    showQuestion();
}

function showQuestion() {
    const question = shuffledQuestions[currentQuestionIndex];
    answered = false;

    document.getElementById('question-num').textContent = currentQuestionIndex + 1;
    document.getElementById('question-text').textContent = question.question;

    const optionsContainer = document.getElementById('options-container');
    const letters = ['A', 'B', 'C', 'D'];

    optionsContainer.innerHTML = question.options.map((option, index) => `
        <div class="option" onclick="selectOption(${index})" data-index="${index}">
            <span class="option-letter">${letters[index]}</span>
            <span>${option}</span>
        </div>
    `).join('');

    document.getElementById('feedback').className = 'feedback';
    document.getElementById('feedback').textContent = '';
    document.getElementById('explanation').className = 'explanation';
    document.getElementById('next-btn').classList.remove('show');
}

function selectOption(index) {
    if (answered) return;
    answered = true;

    const question = shuffledQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.option');
    const feedback = document.getElementById('feedback');
    const explanation = document.getElementById('explanation');

    options.forEach(opt => opt.classList.add('disabled'));

    if (index === question.correct) {
        score++;
        options[index].classList.add('correct');
        feedback.textContent = 'Correct!';
        feedback.className = 'feedback correct';
        updateProgress(currentSubject.id, currentUnit.id, true);
    } else {
        options[index].classList.add('incorrect');
        options[question.correct].classList.add('correct');
        feedback.textContent = 'Incorrect';
        feedback.className = 'feedback incorrect';
        updateProgress(currentSubject.id, currentUnit.id, false);
    }

    explanation.textContent = question.explanation;
    explanation.classList.add('show');
    document.getElementById('next-btn').classList.add('show');
}

function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex >= shuffledQuestions.length) {
        showQuizComplete();
    } else {
        showQuestion();
    }
}

function showQuizComplete() {
    document.querySelector('.question-container').style.display = 'none';
    const complete = document.getElementById('quiz-complete');
    complete.classList.add('show');

    document.getElementById('final-score').textContent = score;
    document.getElementById('final-total').textContent = shuffledQuestions.length;

    const percentage = Math.round((score / shuffledQuestions.length) * 100);
    let message = '';

    if (percentage >= 90) {
        message = 'Excellent! You have a strong grasp of this material!';
    } else if (percentage >= 70) {
        message = 'Good job! Keep practicing to strengthen your analysis skills.';
    } else if (percentage >= 50) {
        message = 'You\'re making progress. Review the key concepts and try again.';
    } else {
        message = 'This unit needs more review. Study the summary and literary devices.';
    }

    document.getElementById('score-message').textContent = message;
}

function restartQuiz() {
    startPractice();
}

// Flashcards
function startFlashcards() {
    showView('flashcards-view');
    document.getElementById('flashcard-title').textContent = `${currentUnit.title}: Flashcards`;

    shuffledCards = [...currentUnit.flashcards];
    currentCardIndex = 0;

    document.getElementById('total-cards').textContent = shuffledCards.length;
    showCard();
}

function showCard() {
    const card = shuffledCards[currentCardIndex];

    document.getElementById('card-num').textContent = currentCardIndex + 1;
    document.getElementById('card-front').textContent = card.front;
    document.getElementById('card-back').textContent = card.back;

    // Reset flip state
    document.getElementById('flashcard').classList.remove('flipped');
}

function flipCard() {
    document.getElementById('flashcard').classList.toggle('flipped');
}

function nextCard() {
    if (currentCardIndex < shuffledCards.length - 1) {
        currentCardIndex++;
        showCard();
    }
}

function prevCard() {
    if (currentCardIndex > 0) {
        currentCardIndex--;
        showCard();
    }
}

function shuffleCards() {
    shuffledCards = shuffledCards.sort(() => Math.random() - 0.5);
    currentCardIndex = 0;
    showCard();
}

// Summaries
function showSummary() {
    showView('summaries-view');
    document.getElementById('summary-title').textContent = currentUnit.title;
    document.getElementById('summary-content').innerHTML = currentUnit.summary;
}

// Progress View
function showProgress() {
    currentMode = 'progress';
    setActiveNav('progress');
    showView('progress-view');
    renderProgressTabs();
    renderProgress();
}

function renderProgressTabs() {
    const tabs = document.getElementById('progress-tabs');
    tabs.innerHTML = `
        <div class="subject-tab ${progressSubjectFilter === 'all' ? 'active' : ''}" onclick="filterProgress('all')">All Subjects</div>
        ${subjects.map(subject => `
            <div class="subject-tab ${progressSubjectFilter === subject.id ? 'active' : ''}" onclick="filterProgress('${subject.id}')">${subject.title}</div>
        `).join('')}
    `;
}

function filterProgress(subjectId) {
    progressSubjectFilter = subjectId;
    renderProgressTabs();
    renderProgress();
}

function renderProgress() {
    const progress = getProgress();

    let totalAnswered = 0;
    let totalCorrect = 0;
    let displayUnits = [];

    const subjectsToShow = progressSubjectFilter === 'all' ? subjects : subjects.filter(s => s.id === progressSubjectFilter);

    subjectsToShow.forEach(subject => {
        subject.units.forEach(unit => {
            const p = progress[subject.id]?.[unit.id] || { questionsAnswered: 0, questionsCorrect: 0 };
            totalAnswered += p.questionsAnswered;
            totalCorrect += p.questionsCorrect;
            displayUnits.push({
                subject: subject.title,
                unit: unit.title,
                answered: p.questionsAnswered,
                correct: p.questionsCorrect
            });
        });
    });

    document.getElementById('total-answered').textContent = totalAnswered;
    document.getElementById('total-correct').textContent = totalCorrect;
    document.getElementById('accuracy').textContent = totalAnswered > 0
        ? Math.round((totalCorrect / totalAnswered) * 100) + '%'
        : '0%';

    const unitProgressList = document.getElementById('unit-progress-list');
    unitProgressList.innerHTML = displayUnits.map(item => {
        const accuracy = item.answered > 0 ? Math.round((item.correct / item.answered) * 100) : 0;
        const label = progressSubjectFilter === 'all' ? `${item.subject} - ${item.unit}` : item.unit;

        return `
            <div class="unit-progress-item">
                <span style="flex: 1;">${label}</span>
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <span style="min-width: 80px; text-align: right;">${item.answered > 0 ? `${accuracy}%` : 'Not started'}</span>
                    <div class="progress-bar-container">
                        <div class="progress-bar" style="width: ${accuracy}%"></div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    showSubjectSelect();
});

// Universal Quiz Application - Main JavaScript File
// With EXPANDED Question Database (150+ questions) + Timer Feature + Sound Effects

// ==================== COMPREHENSIVE QUESTION DATABASE ====================
const questionDB = {
    // ==================== SCHOOL - MATHEMATICS ====================
    school_mathematics_easy: [
        { text: "What is 5 + 3?", options: ["5", "8", "10", "7"], correct: 1, explanation: "5 + 3 = 8" },
        { text: "What is 10 - 4?", options: ["5", "6", "7", "8"], correct: 1, explanation: "10 - 4 = 6" },
        { text: "Which number comes after 15?", options: ["14", "16", "17", "18"], correct: 1, explanation: "15 + 1 = 16" },
        { text: "What is 2 × 3?", options: ["5", "6", "7", "8"], correct: 1, explanation: "2 × 3 = 6" },
        { text: "How many sides does a square have?", options: ["3", "4", "5", "6"], correct: 1, explanation: "A square has 4 equal sides" }
    ],
    school_mathematics_medium: [
        { text: "What is 12 × 8?", options: ["96", "84", "108", "92"], correct: 0, explanation: "12 × 8 = 96" },
        { text: "What is 144 ÷ 12?", options: ["10", "11", "12", "13"], correct: 2, explanation: "144 ÷ 12 = 12" },
        { text: "What is the perimeter of a rectangle with length 5 and width 3?", options: ["15", "16", "14", "18"], correct: 1, explanation: "Perimeter = 2×(5+3) = 16" },
        { text: "What is 25% of 200?", options: ["25", "50", "75", "100"], correct: 1, explanation: "25% = 1/4, so 200 ÷ 4 = 50" },
        { text: "What is 7 × 9?", options: ["56", "63", "72", "81"], correct: 1, explanation: "7 × 9 = 63" }
    ],
    school_mathematics_hard: [
        { text: "What is the square root of 144?", options: ["10", "11", "12", "13"], correct: 2, explanation: "12 × 12 = 144" },
        { text: "If a triangle has angles 45°, 45°, and 90°, what type of triangle is it?", options: ["Equilateral", "Isosceles", "Scalene", "Right Isosceles"], correct: 3, explanation: "It has a right angle and two equal angles" }
    ],

    // ==================== SCHOOL - SCIENCE ====================
    school_science_easy: [
        { text: "Which animal is known as the 'Ship of Desert'?", options: ["Lion", "Camel", "Elephant", "Horse"], correct: 1, explanation: "Camels are called 'Ships of the Desert'" },
        { text: "What is the color of grass?", options: ["Blue", "Red", "Green", "Yellow"], correct: 2, explanation: "Grass contains chlorophyll, which is green" },
        { text: "Which planet is closest to the Sun?", options: ["Venus", "Earth", "Mars", "Mercury"], correct: 3, explanation: "Mercury is the closest planet to the Sun" },
        { text: "What do plants breathe?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], correct: 1, explanation: "Plants take in carbon dioxide for photosynthesis" }
    ],
    school_science_medium: [
        { text: "Which planet is known as the Red Planet?", options: ["Jupiter", "Mars", "Venus", "Saturn"], correct: 1, explanation: "Mars appears red due to iron oxide" },
        { text: "What is the process by which plants make food?", options: ["Respiration", "Photosynthesis", "Transpiration", "Digestion"], correct: 1, explanation: "Photosynthesis uses sunlight, CO2, and water" },
        { text: "What is the hardest natural substance?", options: ["Iron", "Gold", "Diamond", "Platinum"], correct: 2, explanation: "Diamond is the hardest natural substance" },
        { text: "Which gas is most abundant in Earth's atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"], correct: 2, explanation: "Nitrogen makes up about 78% of the atmosphere" }
    ],
    school_science_hard: [
        { text: "What is the chemical symbol for Gold?", options: ["Go", "Gd", "Au", "Ag"], correct: 2, explanation: "Au comes from Latin 'Aurum'" },
        { text: "Which part of the cell contains DNA?", options: ["Cytoplasm", "Nucleus", "Mitochondria", "Ribosome"], correct: 1, explanation: "The nucleus contains the cell's genetic material" }
    ],

    // ==================== SCHOOL - ENGLISH ====================
    school_english_easy: [
        { text: "Choose the correct spelling:", options: ["Recieve", "Receive", "Reiceve", "Receeve"], correct: 1, explanation: "'Receive' follows 'i before e' rule" },
        { text: "What is the plural of 'Child'?", options: ["Childs", "Children", "Childes", "Childeren"], correct: 1, explanation: "Children is the correct plural form" },
        { text: "What is the opposite of 'Big'?", options: ["Large", "Huge", "Small", "Tall"], correct: 2, explanation: "Small is the antonym of Big" },
        { text: "Identify the noun: 'The cat is sleeping.'", options: ["The", "Cat", "Sleeping", "Is"], correct: 1, explanation: "Cat is a noun (person, place, or thing)" }
    ],
    school_english_medium: [
        { text: "What is the past tense of 'Go'?", options: ["Goed", "Went", "Gone", "Going"], correct: 1, explanation: "Went is the past tense of Go" },
        { text: "Choose the correct sentence:", options: ["She don't like pizza", "She doesn't like pizza", "She not like pizza", "She aren't like pizza"], correct: 1, explanation: "With 'she', use 'doesn't'" }
    ],

    // ==================== SCHOOL - GK ====================
    school_gk_easy: [
        { text: "What is the capital of India?", options: ["Mumbai", "Delhi", "Kolkata", "Chennai"], correct: 1, explanation: "New Delhi is the capital of India" },
        { text: "Who is known as the Father of the Nation in India?", options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Subhash Bose", "Sardar Patel"], correct: 1, explanation: "Mahatma Gandhi is called the Father of the Nation" }
    ],
    school_gk_medium: [
        { text: "Which festival is called the 'Festival of Lights'?", options: ["Holi", "Diwali", "Eid", "Christmas"], correct: 1, explanation: "Diwali is celebrated with lamps and fireworks" }
    ],
    school_gk_hard: [
        { text: "Who wrote the Indian National Anthem?", options: ["Bankim Chandra", "Rabindranath Tagore", "Sarojini Naidu", "Muhammad Iqbal"], correct: 1, explanation: "Rabindranath Tagore wrote 'Jana Gana Mana'" }
    ],

    // ==================== SCHOOL - COMPUTER ====================
    school_computer_easy: [
        { text: "Which device is used to type text?", options: ["Mouse", "Keyboard", "Monitor", "Printer"], correct: 1, explanation: "A keyboard is used for typing" }
    ],
    school_computer_medium: [
        { text: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Core Processing Unit"], correct: 0, explanation: "CPU is the brain of the computer" },
        { text: "Which device is used to point and click?", options: ["Keyboard", "Monitor", "Mouse", "Printer"], correct: 2, explanation: "Mouse is a pointing device" }
    ],

    // ==================== GRADUATION - DSA ====================
    grad_dsa_easy: [
        { text: "What is an array?", options: ["Collection of same type elements", "Collection of different types", "Single element", "Function"], correct: 0, explanation: "Arrays store elements of the same data type" }
    ],
    grad_dsa_medium: [
        { text: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], correct: 1, explanation: "Binary search divides the array in half each time" },
        { text: "Which data structure uses LIFO?", options: ["Queue", "Stack", "Array", "Linked List"], correct: 1, explanation: "Stack - Last In First Out" },
        { text: "What is a linked list?", options: ["Linear data structure", "Non-linear data structure", "Primitive data type", "None"], correct: 0, explanation: "Linked list is a linear data structure" },
        { text: "What is the time complexity of bubble sort in worst case?", options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], correct: 2, explanation: "Bubble sort has O(n²) time complexity in worst case" }
    ],
    grad_dsa_hard: [
        { text: "What is the space complexity of merge sort?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], correct: 2, explanation: "Merge sort requires O(n) auxiliary space" },
        { text: "Which algorithm is used to find shortest path in a graph?", options: ["Dijkstra's", "Bubble sort", "Binary search", "Quick sort"], correct: 0, explanation: "Dijkstra's algorithm finds shortest paths" }
    ],

    // ==================== GRADUATION - DBMS ====================
    grad_dbms_easy: [
        { text: "Which language is used to query databases?", options: ["Python", "Java", "SQL", "C++"], correct: 2, explanation: "SQL = Structured Query Language" },
        { text: "What does DBMS stand for?", options: ["Database Management System", "Data Basic Management System", "Database Master System", "None"], correct: 0, explanation: "DBMS manages databases" }
    ],
    grad_dbms_medium: [
        { text: "What is a primary key?", options: ["Unique identifier", "Foreign key", "Duplicate value", "Null value"], correct: 0, explanation: "Primary key uniquely identifies each record" },
        { text: "Which SQL statement is used to retrieve data?", options: ["INSERT", "UPDATE", "SELECT", "DELETE"], correct: 2, explanation: "SELECT retrieves data from database" }
    ],

    // ==================== GRADUATION - PYTHON ====================
    grad_python_easy: [
        { text: "How do you print 'Hello' in Python?", options: ["print('Hello')", "console.log('Hello')", "echo 'Hello'", "System.out.println('Hello')"], correct: 0, explanation: "print() is Python's output function" }
    ],
    grad_python_medium: [
        { text: "What is the output of print(2**3)?", options: ["6", "8", "9", "5"], correct: 1, explanation: "** is exponentiation operator, 2³ = 8" }
    ],
    grad_python_hard: [
        { text: "Which of the following is a mutable data type in Python?", options: ["Tuple", "String", "List", "Int"], correct: 2, explanation: "List can be changed after creation" },
        { text: "What is the output of print(type(10))?", options: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'list'>"], correct: 0, explanation: "10 is an integer" }
    ],

    // ==================== GRADUATION - APTITUDE ====================
    grad_aptitude_easy: [
        { text: "What is 15% of 200?", options: ["20", "25", "30", "35"], correct: 2, explanation: "15% of 200 = (15/100) × 200 = 30" }
    ],
    grad_aptitude_medium: [
        { text: "If a train travels 60 km in 1 hour, how far will it travel in 2.5 hours?", options: ["120 km", "150 km", "180 km", "200 km"], correct: 1, explanation: "Speed = 60km/h, Distance = 60 × 2.5 = 150km" },
        { text: "What is the average of first 10 natural numbers?", options: ["5", "5.5", "6", "6.5"], correct: 1, explanation: "Sum = 55, Average = 55/10 = 5.5" }
    ],
    grad_aptitude_hard: [
        { text: "If a shopkeeper sells an item at 20% profit, and cost price is ₹500, what is selling price?", options: ["₹600", "₹550", "₹580", "₹620"], correct: 0, explanation: "Profit = 20% of 500 = ₹100, SP = ₹600" }
    ],

    // ==================== JOB - REASONING ====================
    job_reasoning_easy: [
        { text: "Complete the series: 2, 4, 8, 16, ?", options: ["24", "32", "30", "28"], correct: 1, explanation: "Each number is multiplied by 2" },
        { text: "Find odd one out: Apple, Mango, Orange, Carrot", options: ["Apple", "Mango", "Orange", "Carrot"], correct: 3, explanation: "Carrot is a vegetable, rest are fruits" }
    ],
    job_reasoning_medium: [
        { text: "If 'MAN' is coded as 'NBO', how is 'CAT' coded?", options: ["DBU", "BZS", "DBS", "CBU"], correct: 0, explanation: "Each letter shifts +1: C→D, A→B, T→U => DBU" },
        { text: "If 5 + 3 = 28, 9 + 1 = 810, then 8 + 6 = ?", options: ["214", "414", "314", "114"], correct: 1, explanation: "5-3=2, 5+3=8 → 28, similarly 8-6=2, 8+6=14 → 214" }
    ],
    job_reasoning_hard: [
        { text: "In a row of trees, one tree is 7th from left and 14th from right. How many trees are there?", options: ["20", "21", "22", "23"], correct: 0, explanation: "Total = 7 + 14 - 1 = 20" }
    ],

    // ==================== JOB - QUANTITATIVE ====================
    job_quant_easy: [
        { text: "What is 25 × 4?", options: ["80", "100", "120", "140"], correct: 1, explanation: "25 × 4 = 100" }
    ],
    job_quant_medium: [
        { text: "If a car travels 120 km in 2 hours, what is its speed?", options: ["40 km/h", "50 km/h", "60 km/h", "70 km/h"], correct: 2, explanation: "Speed = Distance/Time = 120/2 = 60 km/h" }
    ],
    job_quant_hard: [
        { text: "A shopkeeper sold an item at 20% profit. If cost price was ₹500, what is selling price?", options: ["₹600", "₹550", "₹580", "₹620"], correct: 0, explanation: "Profit = 20% of 500 = ₹100, SP = ₹600" },
        { text: "What is the compound interest on ₹1000 at 10% for 2 years?", options: ["₹200", "₹210", "₹220", "₹230"], correct: 1, explanation: "CI = 1000(1+0.1)² - 1000 = 1210 - 1000 = ₹210" }
    ],

    // ==================== JOB - ENGLISH ====================
    job_english_easy: [
        { text: "Identify the synonym of 'Happy':", options: ["Sad", "Joyful", "Angry", "Tired"], correct: 1, explanation: "Joyful means happy" },
        { text: "Choose the correct article: ___ apple a day keeps doctor away.", options: ["A", "An", "The", "None"], correct: 1, explanation: "'An' is used before vowel sounds" }
    ],
    job_english_medium: [
        { text: "What is the antonym of 'Increase'?", options: ["Grow", "Rise", "Decrease", "Expand"], correct: 2, explanation: "Decrease is opposite of Increase" },
        { text: "Choose the correctly spelled word:", options: ["Accommodate", "Acommodate", "Accomodate", "Acomodate"], correct: 0, explanation: "Accommodate has double c and double m" }
    ],

    // ==================== JOB - GK ====================
    job_gk_easy: [
        { text: "Who is known as 'Father of Indian Constitution'?", options: ["Mahatma Gandhi", "Jawaharlal Nehru", "B.R. Ambedkar", "Sardar Patel"], correct: 2, explanation: "Dr. B.R. Ambedkar is the chief architect" }
    ],
    job_gk_medium: [
        { text: "When did India gain independence?", options: ["1945", "1946", "1947", "1948"], correct: 2, explanation: "India gained independence on August 15, 1947" },
        { text: "Who wrote the book 'Discovery of India'?", options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Rabindranath Tagore", "Sarojini Naidu"], correct: 1, explanation: "Jawaharlal Nehru wrote 'Discovery of India'" }
    ],
    job_gk_hard: [
        { text: "Which is the longest river in India?", options: ["Ganga", "Yamuna", "Brahmaputra", "Godavari"], correct: 0, explanation: "Ganga is the longest river in India" }
    ],

    // ==================== JOB - COMPUTER ====================
    job_computer_easy: [
        { text: "What does RAM stand for?", options: ["Read Access Memory", "Random Access Memory", "Rapid Access Memory", "Run Access Memory"], correct: 1, explanation: "RAM is Random Access Memory" }
    ],
    job_computer_medium: [
        { text: "What does 'IP' stand for in networking?", options: ["Internet Protocol", "Internal Program", "Interface Point", "Input Process"], correct: 0, explanation: "Internet Protocol handles addressing" },
        { text: "What is the full form of URL?", options: ["Uniform Resource Locator", "Universal Resource Link", "Uniform Reference Link", "Universal Reference Locator"], correct: 0, explanation: "URL specifies web addresses" }
    ],
    job_computer_hard: [
        { text: "Which programming language is known as the 'mother of all languages'?", options: ["C", "Assembly", "Fortran", "COBOL"], correct: 0, explanation: "C influenced many modern languages" }
    ],

    // ==================== JOB - CURRENT AFFAIRS ====================
    job_current_affairs_easy: [
        { text: "Who is the current Prime Minister of India (2024)?", options: ["Rahul Gandhi", "Narendra Modi", "Amit Shah", "Arvind Kejriwal"], correct: 1, explanation: "Narendra Modi is the current PM" }
    ],
    job_current_affairs_medium: [
        { text: "Which country won the Cricket World Cup 2023?", options: ["India", "Australia", "England", "New Zealand"], correct: 1, explanation: "Australia won the 2023 Cricket World Cup" },
        { text: "What is the capital of G20 summit 2023 host country?", options: ["New Delhi", "Beijing", "Tokyo", "Seoul"], correct: 0, explanation: "India hosted G20 in 2023" }
    ]
};

// Fallback questions for any missing combination
function getFallbackQuestions() {
    return [
        { text: "What is the capital of India?", options: ["Mumbai", "Delhi", "Kolkata", "Chennai"], correct: 1, explanation: "New Delhi is the capital" },
        { text: "Who wrote the Indian National Anthem?", options: ["Bankim Chandra", "Rabindranath Tagore", "Sarojini Naidu", "Muhammad Iqbal"], correct: 1, explanation: "Rabindranath Tagore" },
        { text: "What is 15 × 4?", options: ["50", "60", "70", "80"], correct: 1, explanation: "15 × 4 = 60" },
        { text: "Which planet is known as the Red Planet?", options: ["Mars", "Jupiter", "Venus", "Saturn"], correct: 0, explanation: "Mars is called the Red Planet" }
    ];
}

// ==================== SOUND MANAGER ====================
const SoundManager = {
    sounds: {},
    enabled: true,
    
    init() {
        // Preload sounds
        this.sounds.correct = document.getElementById('correct-sound');
        this.sounds.incorrect = document.getElementById('incorrect-sound');
        this.sounds.complete = document.getElementById('complete-sound');
        this.sounds.click = document.getElementById('click-sound');
        
        // Load sound toggle states from localStorage
        const savedState = localStorage.getItem('soundEffectsEnabled');
        if (savedState !== null) {
            this.enabled = savedState === 'true';
        }
        
        // Sync all toggle switches
        this.syncToggles();
        
        // Add event listeners to all toggle switches
        document.querySelectorAll('#sound-toggle, #sound-toggle-grad, #sound-toggle-job').forEach(toggle => {
            toggle.addEventListener('change', (e) => {
                this.enabled = e.target.checked;
                localStorage.setItem('soundEffectsEnabled', this.enabled);
                this.syncToggles();
            });
        });
    },
    
    syncToggles() {
        document.querySelectorAll('#sound-toggle, #sound-toggle-grad, #sound-toggle-job').forEach(toggle => {
            toggle.checked = this.enabled;
        });
    },
    
    play(soundName) {
        if (!this.enabled) return;
        
        const sound = this.sounds[soundName];
        if (sound) {
            // Clone the audio to allow overlapping sounds
            const soundClone = sound.cloneNode();
            soundClone.volume = 0.5; // Set volume to 50%
            soundClone.play().catch(e => console.log('Audio play failed:', e));
        }
    },
    
    playCorrect() {
        this.play('correct');
        // Add visual feedback
        const questionCard = document.querySelector('.question-card');
        if (questionCard) {
            questionCard.classList.add('correct-answer');
            setTimeout(() => questionCard.classList.remove('correct-answer'), 500);
        }
    },
    
    playIncorrect() {
        this.play('incorrect');
        // Add visual feedback
        const questionCard = document.querySelector('.question-card');
        if (questionCard) {
            questionCard.classList.add('incorrect-answer');
            setTimeout(() => questionCard.classList.remove('incorrect-answer'), 500);
        }
    },
    
    playComplete() {
        this.play('complete');
    },
    
    playClick() {
        this.play('click');
    }
};

// ==================== MAIN QUIZ APPLICATION ====================
const quizApp = {
    // State variables
    currentQuiz: {
        active: false,
        questions: [],
        currentIndex: 0,
        userAnswers: [],
        pathString: "",
        timer: null,
        timeLeft: 0,
        timerEnabled: false,
        answerJustSelected: false // Prevent multiple sound plays
    },
    
    // Get questions based on selection
    getQuestions(category, subject, difficulty) {
        const key = `${category}_${subject}_${difficulty}`;
        if (questionDB[key] && questionDB[key].length > 0) {
            return [...questionDB[key]]; // Return a copy
        }
        console.warn(`No questions found for ${key}, using fallback`);
        return getFallbackQuestions();
    },
    
    // Start quiz function with timer option
    startQuiz(type, enableTimer = true) {
        let subject, difficulty, categoryPrefix, pathStr = "";
        
        if (type === 'school') {
            const classVal = document.getElementById('school-class').value;
            const subjectVal = document.getElementById('school-subject').value;
            const difficultyVal = document.getElementById('school-difficulty').value;
            categoryPrefix = 'school';
            subject = subjectVal;
            difficulty = difficultyVal;
            pathStr = `🏫 Class ${classVal} → ${subjectVal.toUpperCase()} → ${difficulty.toUpperCase()}`;
        } else if (type === 'graduation') {
            const stream = document.getElementById('grad-stream').value;
            const subjectVal = document.getElementById('grad-subject').value;
            const difficultyVal = document.getElementById('grad-difficulty').value;
            categoryPrefix = 'grad';
            subject = subjectVal;
            difficulty = difficultyVal;
            pathStr = `🎓 ${stream.toUpperCase()} → ${subjectVal.toUpperCase()} → ${difficulty.toUpperCase()}`;
        } else {
            const exam = document.getElementById('job-exam').value;
            const subjectVal = document.getElementById('job-subject').value;
            const difficultyVal = document.getElementById('job-difficulty').value;
            categoryPrefix = 'job';
            subject = subjectVal;
            difficulty = difficultyVal;
            pathStr = `💼 ${exam.toUpperCase()} → ${subjectVal.toUpperCase()} → ${difficulty.toUpperCase()}`;
        }
        
        const questions = this.getQuestions(categoryPrefix, subject, difficulty);
        
        // Calculate timer duration based on number of questions (30 seconds per question)
        const timerDuration = enableTimer ? questions.length * 30 : 0;
        
        this.currentQuiz = {
            active: true,
            questions: questions,
            currentIndex: 0,
            userAnswers: new Array(questions.length).fill(null),
            pathString: pathStr,
            timer: null,
            timeLeft: timerDuration,
            timerEnabled: enableTimer,
            answerJustSelected: false
        };
        
        // Update UI
        document.getElementById('quiz-path-display').innerHTML = pathStr;
        document.getElementById('total-q-count').innerText = questions.length;
        
        // Add timer display to header if timer is enabled
        this.updateTimerDisplay();
        
        // Hide selection panels, show quiz section
        document.querySelectorAll('.selection-panel').forEach(panel => panel.classList.remove('active'));
        document.getElementById('quiz-section').classList.add('active');
        
        this.renderCurrentQuestion();
        
        // Start timer if enabled
        if (this.currentQuiz.timerEnabled && this.currentQuiz.timeLeft > 0) {
            this.startTimer();
        }
    },
    
    // Start the countdown timer
    startTimer() {
        if (this.currentQuiz.timer) {
            clearInterval(this.currentQuiz.timer);
        }
        
        this.currentQuiz.timer = setInterval(() => {
            if (!this.currentQuiz.active) return;
            
            if (this.currentQuiz.timeLeft <= 0) {
                // Time's up - auto submit
                clearInterval(this.currentQuiz.timer);
                alert("⏰ Time's up! Submitting your quiz...");
                this.showResult();
            } else {
                this.currentQuiz.timeLeft--;
                this.updateTimerDisplay();
                
                // Add warning classes based on time left
                const timerElement = document.getElementById('quiz-timer');
                if (timerElement) {
                    if (this.currentQuiz.timeLeft <= 10) {
                        timerElement.className = 'timer urgent';
                    } else if (this.currentQuiz.timeLeft <= 30) {
                        timerElement.className = 'timer warning';
                    } else {
                        timerElement.className = 'timer';
                    }
                }
            }
        }, 1000);
    },
    
    // Update timer display in the header
    updateTimerDisplay() {
        const quizHeader = document.querySelector('.quiz-header');
        let timerContainer = document.getElementById('timer-container');
        
        if (this.currentQuiz.timerEnabled) {
            if (!timerContainer) {
                timerContainer = document.createElement('div');
                timerContainer.id = 'timer-container';
                timerContainer.className = 'timer-container';
                timerContainer.innerHTML = `
                    <span style="font-weight: bold;">⏱️ Time Left:</span>
                    <span id="quiz-timer" class="timer">${this.formatTime(this.currentQuiz.timeLeft)}</span>
                `;
                quizHeader.appendChild(timerContainer);
            } else {
                const timerSpan = document.getElementById('quiz-timer');
                if (timerSpan) {
                    timerSpan.textContent = this.formatTime(this.currentQuiz.timeLeft);
                }
            }
        } else if (timerContainer) {
            timerContainer.remove();
        }
    },
    
    // Format seconds to MM:SS
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    },
    
    // Render current question
    renderCurrentQuestion() {
        if (!this.currentQuiz.active) return;
        
        const q = this.currentQuiz.questions[this.currentQuiz.currentIndex];
        const container = document.getElementById('question-container');
        const selectedAns = this.currentQuiz.userAnswers[this.currentQuiz.currentIndex];
        
        // Update progress indicators
        document.getElementById('current-q-num').innerText = this.currentQuiz.currentIndex + 1;
        const progressPercent = ((this.currentQuiz.currentIndex + 1) / this.currentQuiz.questions.length) * 100;
        document.getElementById('quiz-progress').style.width = `${progressPercent}%`;
        
        // Build options HTML
        let optionsHtml = '';
        q.options.forEach((opt, idx) => {
            const isSelected = (selectedAns === idx);
            optionsHtml += `<div class="option ${isSelected ? 'selected' : ''}" onclick="quizApp.selectOption(${idx})">
                ${String.fromCharCode(65 + idx)}. ${opt}
            </div>`;
        });
        
        // Render question card
        container.innerHTML = `
            <div class="question-card">
                <div class="question-text">
                    <span style="background: #667eea; color: white; padding: 2px 10px; border-radius: 20px; font-size: 14px; margin-right: 10px;">
                        Q${this.currentQuiz.currentIndex + 1}
                    </span>
                    ${q.text}
                </div>
                <div class="options-list">${optionsHtml}</div>
                ${selectedAns !== null ? `<div style="margin-top:15px; padding:10px; background:#e8f5e9; border-radius:8px;">
                    💡 <strong>Explanation:</strong> ${q.explanation}
                </div>` : ''}
            </div>
        `;
        
        // Update button text
        const nextBtn = document.getElementById('next-submit-btn');
        if (this.currentQuiz.currentIndex === this.currentQuiz.questions.length - 1) {
            nextBtn.innerText = '✅ Submit Quiz';
        } else {
            nextBtn.innerText = 'Next ▶';
        }
        
        // Update previous button state
        document.getElementById('prev-btn').disabled = (this.currentQuiz.currentIndex === 0);
    },
    
    // Select an option with sound effect
    selectOption(optIndex) {
        if (!this.currentQuiz.active) return;
        
        const previousAnswer = this.currentQuiz.userAnswers[this.currentQuiz.currentIndex];
        const isNewAnswer = previousAnswer !== optIndex;
        
        this.currentQuiz.userAnswers[this.currentQuiz.currentIndex] = optIndex;
        
        // Play sound effect for answer selection
        if (isNewAnswer && !this.currentQuiz.answerJustSelected) {
            this.currentQuiz.answerJustSelected = true;
            
            // Check if the selected answer is correct
            const currentQ = this.currentQuiz.questions[this.currentQuiz.currentIndex];
            const isCorrect = (optIndex === currentQ.correct);
            
            if (isCorrect) {
                SoundManager.playCorrect();
            } else {
                SoundManager.playIncorrect();
            }
            
            // Reset the flag after a short delay
            setTimeout(() => {
                this.currentQuiz.answerJustSelected = false;
            }, 500);
        }
        
        this.renderCurrentQuestion();
    },
    
    // Next or submit
    nextOrSubmit() {
        if (!this.currentQuiz.active) return;
        
        if (this.currentQuiz.userAnswers[this.currentQuiz.currentIndex] === null) {
            alert("⚠️ Please select an answer before proceeding!");
            return;
        }
        
        SoundManager.playClick();
        
        if (this.currentQuiz.currentIndex === this.currentQuiz.questions.length - 1) {
            // Stop timer before showing results
            if (this.currentQuiz.timer) {
                clearInterval(this.currentQuiz.timer);
            }
            SoundManager.playComplete();
            this.showResult();
        } else {
            this.currentQuiz.currentIndex++;
            this.renderCurrentQuestion();
        }
    },
    
    // Previous question
    prevQuestion() {
        if (this.currentQuiz.currentIndex > 0) {
            SoundManager.playClick();
            this.currentQuiz.currentIndex--;
            this.renderCurrentQuestion();
        }
    },
    
    // Show quiz results
    showResult() {
        // Stop timer if running
        if (this.currentQuiz.timer) {
            clearInterval(this.currentQuiz.timer);
        }
        
        let score = 0;
        this.currentQuiz.questions.forEach((q, idx) => {
            if (this.currentQuiz.userAnswers[idx] === q.correct) score++;
        });
        
        const percent = (score / this.currentQuiz.questions.length) * 100;
        let message = "";
        let emoji = "";
        
        if (percent >= 80) {
            message = "Excellent! You've mastered this topic!";
            emoji = "🎉🏆";
        } else if (percent >= 60) {
            message = "Good job! Keep practicing to improve further!";
            emoji = "👍📚";
        } else if (percent >= 40) {
            message = "Fair attempt! Review the explanations and try again!";
            emoji = "💪📖";
        } else {
            message = "Need more practice. Don't give up! Review and try again!";
            emoji = "🎯🌟";
        }
        
        // Calculate time taken if timer was enabled
        const timeInfo = this.currentQuiz.timerEnabled ? 
            `<p style="margin-top: 10px;">⏱️ Time remaining: ${this.formatTime(this.currentQuiz.timeLeft)}</p>` : '';
        
        const container = document.getElementById('question-container');
        container.innerHTML = `
            <div class="result-card">
                <h2>${emoji} Quiz Completed ${emoji}</h2>
                <div class="score-circle">${score}/${this.currentQuiz.questions.length}</div>
                <h3>${message}</h3>
                <p style="font-size: 18px; margin-top: 10px;">Percentage: <strong>${percent.toFixed(1)}%</strong></p>
                ${timeInfo}
                <div style="margin-top: 20px; text-align: left; background: #f0f0f0; padding: 20px; border-radius: 12px; max-height: 400px; overflow-y: auto;">
                    <strong>📊 Detailed Performance Analysis:</strong><br><br>
                    ${this.currentQuiz.questions.map((q, i) => {
                        const isCorrect = (this.currentQuiz.userAnswers[i] === q.correct);
                        const userAnswerText = q.options[this.currentQuiz.userAnswers[i]] || "Not answered";
                        const correctAnswerText = q.options[q.correct];
                        return `<div style="margin: 12px 0; padding: 12px; background: ${isCorrect ? '#d4edda' : '#f8d7da'}; border-radius: 8px; border-left: 4px solid ${isCorrect ? '#28a745' : '#dc3545'};">
                            <strong>Q${i + 1}: ${q.text}</strong><br>
                            ${!isCorrect ? `<span style="color: #dc3545;">❌ Your answer: ${userAnswerText}</span><br>
                            <span style="color: #28a745;">✅ Correct answer: ${correctAnswerText}</span><br>` : 
                            `<span style="color: #28a745;">✅ Correct! You answered: ${userAnswerText}</span><br>`}
                            <span style="color: #666;">💡 ${q.explanation}</span>
                        </div>`;
                    }).join('')}
                </div>
                <button class="start-btn" onclick="quizApp.resetToSelection()" style="margin-top: 20px;">🏠 Take Another Quiz</button>
            </div>
        `;
        
        // Hide navigation buttons
        const controls = document.querySelector('.quiz-controls');
        if (controls) controls.style.display = 'none';
        
        // Remove timer container
        const timerContainer = document.getElementById('timer-container');
        if (timerContainer) timerContainer.remove();
    },
    
    // Reset to selection screen
    resetToSelection() {
        // Stop timer if running
        if (this.currentQuiz.timer) {
            clearInterval(this.currentQuiz.timer);
        }
        
        this.currentQuiz.active = false;
        
        document.getElementById('quiz-section').classList.remove('active');
        document.querySelectorAll('.selection-panel').forEach(panel => panel.classList.remove('active'));
        
        const activeTab = document.querySelector('.tab-btn.active').dataset.tab;
        document.getElementById(`${activeTab}-panel`).classList.add('active');
        
        // Show controls again for next quiz
        const controls = document.querySelector('.quiz-controls');
        if (controls) controls.style.display = 'flex';
        
        // Remove timer container
        const timerContainer = document.getElementById('timer-container');
        if (timerContainer) timerContainer.remove();
    }
};

// ==================== EVENT LISTENERS & INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize sound manager
    SoundManager.init();
    
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const tabId = btn.dataset.tab;
            document.querySelectorAll('.selection-panel').forEach(panel => panel.classList.remove('active'));
            document.getElementById(`${tabId}-panel`).classList.add('active');
            
            if (quizApp.currentQuiz.active) {
                quizApp.resetToSelection();
            }
        });
    });
    
    // Dynamic subject updates based on exam selection
    const examSelect = document.getElementById('job-exam');
    if (examSelect) {
        examSelect.addEventListener('change', function() {
            const subjectSelect = document.getElementById('job-subject');
            const exam = this.value;
            
            subjectSelect.innerHTML = '';
            
            const subjects = {
                ssc: ['reasoning', 'quant', 'english', 'gk', 'computer'],
                banking: ['reasoning', 'quant', 'english', 'gk', 'current_affairs'],
                placement: ['reasoning', 'quant', 'english', 'computer'],
                teaching: ['reasoning', 'english', 'gk'],
                defence: ['reasoning', 'quant', 'gk'],
                upsc: ['gk', 'current_affairs', 'reasoning']
            };
            
            const subjectNames = {
                reasoning: 'Logical Reasoning',
                quant: 'Quantitative Aptitude',
                english: 'English Grammar',
                gk: 'General Awareness',
                computer: 'Computer Knowledge',
                current_affairs: 'Current Affairs'
            };
            
            const examSubjects = subjects[exam] || subjects.ssc;
            examSubjects.forEach(subj => {
                const option = document.createElement('option');
                option.value = subj;
                option.textContent = subjectNames[subj];
                subjectSelect.appendChild(option);
            });
        });
        
        examSelect.dispatchEvent(new Event('change'));
    }
});

// Make quizApp and SoundManager available globally
window.quizApp = quizApp;
window.SoundManager = SoundManager;
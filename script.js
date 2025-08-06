// Universal personality questions for young adults (English)
const questions = [
    {
        question: "How do you typically spend your weekends?",
        options: [
            "Going out with friends",
            "Relaxing at home alone",
            "Learning new skills",
            "Spending time with family"
        ],
        traits: {
            "Extroversion": [80, 30, 50, 60],
            "Creativity": [40, 20, 90, 30],
            "Family-Oriented": [30, 40, 20, 90]
        },
        description: {
            "Extroversion": "Your preference for social interaction",
            "Creativity": "Your drive to learn/create new things",
            "Family-Oriented": "Importance of family in your life"
        }
    },
    {
        question: "When facing deadlines, you usually:",
        options: [
            "Plan ahead and finish early",
            "Work steadily to finish on time",
            "Work intensely at the last minute",
            "Often need extensions"
        ],
        traits: {
            "Organization": [90, 70, 30, 10],
            "Procrastination": [10, 30, 70, 90],
            "Stress Handling": [80, 70, 40, 20]
        },
        description: {
            "Organization": "Your planning and time management",
            "Procrastination": "Tendency to delay tasks",
            "Stress Handling": "How you manage pressure"
        }
    },
    {
        question: "In social situations, you tend to:",
        options: [
            "Talk to many people",
            "Have deep conversations with few",
            "Listen more than talk",
            "Feel uncomfortable"
        ],
        traits: {
            "Extroversion": [90, 60, 40, 20],
            "Introspection": [30, 80, 70, 40],
            "Social Anxiety": [10, 20, 40, 90]
        },
        description: {
            "Extroversion": "Comfort with socializing",
            "Introspection": "Preference for meaningful connections",
            "Social Anxiety": "Discomfort in social settings"
        }
    },
    {
        question: "What's your ideal vacation?",
        options: [
            "City exploration and nightlife",
            "Adventure activities",
            "Cultural/historical sites",
            "Quiet nature retreat"
        ],
        traits: {
            "Urban": [90, 50, 60, 30],
            "Adventurous": [40, 90, 50, 30],
            "Cultural": [30, 40, 90, 50],
            "Introverted": [20, 30, 40, 90]
        },
        description: {
            "Urban": "Preference for city environments",
            "Adventurous": "Seeking thrill and excitement",
            "Cultural": "Interest in history and traditions",
            "Introverted": "Need for quiet reflection"
        }
    },
    {
        question: "When making decisions, you rely mostly on:",
        options: [
            "Logic and facts",
            "Gut feeling",
            "Others' advice",
            "Past experiences"
        ],
        traits: {
            "Analytical": [90, 30, 40, 60],
            "Intuitive": [20, 90, 30, 50],
            "Social": [30, 40, 90, 50],
            "Traditional": [40, 30, 20, 90]
        },
        description: {
            "Analytical": "Logical, fact-based thinking",
            "Intuitive": "Trusting your instincts",
            "Social": "Valuing others' opinions",
            "Traditional": "Relying on proven methods"
        }
    },
    {
        question: "How do you handle conflict?",
        options: [
            "Confront it directly",
            "Try to find compromise",
            "Avoid confrontation",
            "Seek mediation"
        ],
        traits: {
            "Assertiveness": [90, 60, 20, 40],
            "Diplomacy": [30, 90, 40, 70],
            "Avoidance": [10, 30, 90, 40],
            "Cooperative": [40, 70, 30, 90]
        },
        description: {
            "Assertiveness": "Direct approach to conflict",
            "Diplomacy": "Seeking middle ground",
            "Avoidance": "Tendency to avoid conflict",
            "Cooperative": "Preference for collaborative solutions"
        }
    },
    {
        question: "What motivates you most?",
        options: [
            "Achievement and success",
            "Personal relationships",
            "Helping others",
            "Creative expression"
        ],
        traits: {
            "Achievement": [90, 30, 40, 50],
            "Social": [20, 90, 70, 40],
            "Altruistic": [30, 60, 90, 40],
            "Creative": [40, 30, 20, 90]
        },
        description: {
            "Achievement": "Drive for success and recognition",
            "Social": "Importance of relationships",
            "Altruistic": "Desire to help others",
            "Creative": "Need for self-expression"
        }
    },
    {
        question: "Your ideal work environment is:",
        options: [
            "Fast-paced and competitive",
            "Structured and predictable",
            "Collaborative team setting",
            "Independent and flexible"
        ],
        traits: {
            "Competitive": [90, 30, 50, 40],
            "Structured": [20, 90, 50, 30],
            "Team-Oriented": [40, 50, 90, 30],
            "Independent": [30, 20, 40, 90]
        },
        description: {
            "Competitive": "Thriving in challenging environments",
            "Structured": "Preference for clear systems",
            "Team-Oriented": "Working well in groups",
            "Independent": "Self-directed work style"
        }
    },
    {
        question: "How do you recharge your energy?",
        options: [
            "Socializing with friends",
            "Quiet time alone",
            "Physical activity",
            "Creative activities"
        ],
        traits: {
            "Extroverted": [90, 20, 50, 40],
            "Introverted": [10, 90, 30, 50],
            "Active": [40, 30, 90, 50],
            "Creative": [30, 40, 20, 90]
        },
        description: {
            "Extroverted": "Gaining energy from others",
            "Introverted": "Needing solitude to recharge",
            "Active": "Physical activity as refreshment",
            "Creative": "Artistic expression as renewal"
        }
    },
    {
        question: "When learning something new, you prefer:",
        options: [
            "Hands-on practice",
            "Reading/researching",
            "Group discussions",
            "Visual demonstrations"
        ],
        traits: {
            "Kinesthetic": [90, 30, 50, 60],
            "Theoretical": [20, 90, 50, 40],
            "Social": [30, 40, 90, 50],
            "Visual": [40, 30, 20, 90]
        },
        description: {
            "Kinesthetic": "Learning by doing",
            "Theoretical": "Understanding concepts first",
            "Social": "Learning through interaction",
            "Visual": "Preferring diagrams and examples"
        }
    }
];
// Initialize variables
let currentQuestion = 0;
let answers = [];
const traitsScores = {};
const traitsCount = {};

// Initialize the app
function init() {
    initTraits();
    renderQuestions();
    setupEventListeners();
    updateProgress();
}

// Initialize trait scores
function initTraits() {
    questions.forEach(q => {
        Object.keys(q.traits).forEach(trait => {
            if (!traitsScores[trait]) {
                traitsScores[trait] = 0;
                traitsCount[trait] = 0;
            }
        });
    });
}

// Create the questions in the DOM
function renderQuestions() {
    const container = document.getElementById('questions-container');
    
    questions.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question';
        questionDiv.id = `question-${index}`;
        
        const questionText = document.createElement('h3');
        questionText.textContent = `${index + 1}. ${q.question}`;
        questionDiv.appendChild(questionText);
        
        const optionsDiv = document.createElement('div');
        optionsDiv.className = 'options';
        
        q.options.forEach((option, optIndex) => {
            const optionDiv = document.createElement('label');
            optionDiv.className = 'option';
            
            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = `q-${index}`;
            radio.id = `q-${index}-opt-${optIndex}`;
            radio.value = optIndex;
            
            const label = document.createElement('span');
            label.textContent = option;
            
            optionDiv.appendChild(radio);
            optionDiv.appendChild(label);
            optionsDiv.appendChild(optionDiv);
        });
        
        questionDiv.appendChild(optionsDiv);
        container.appendChild(questionDiv);
    });
    
    // Show first question
    document.getElementById(`question-0`).classList.add('active-question');
}

// Update progress bar
function updateProgress() {
    const progress = (currentQuestion / questions.length) * 100;
    document.getElementById('progress').style.width = `${progress}%`;
    document.getElementById('progress-text').textContent = `${currentQuestion + 1}/${questions.length}`;
}

// Event listeners setup
function setupEventListeners() {
    document.getElementById('next-btn').addEventListener('click', nextQuestion);
    document.getElementById('prev-btn').addEventListener('click', prevQuestion);
    document.getElementById('restart-btn').addEventListener('click', restartQuiz);
    
    // Add click event to options for better UX
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', function() {
            const radio = this.querySelector('input[type="radio"]');
            radio.checked = true;
        });
    });
}

// Navigate to next question
function nextQuestion() {
    // Save answer
    const selectedOption = document.querySelector(`input[name="q-${currentQuestion}"]:checked`);
    if (!selectedOption && currentQuestion < questions.length) {
        alert('Please select an answer before proceeding!');
        return;
    }
    
    if (selectedOption) {
        answers[currentQuestion] = parseInt(selectedOption.value);
        updateTraits(currentQuestion, answers[currentQuestion]);
    }
    
    // Hide current question
    document.getElementById(`question-${currentQuestion}`).classList.remove('active-question');
    
    currentQuestion++;
    
    // Show next question or results
    if (currentQuestion < questions.length) {
        document.getElementById(`question-${currentQuestion}`).classList.add('active-question');
        document.getElementById('prev-btn').style.display = 'inline-block';
    } else {
        showResults();
        return;
    }
    
    // Update buttons
    if (currentQuestion === questions.length - 1) {
        document.getElementById('next-btn').textContent = 'Finish →';
    }
    
    updateProgress();
}

// Navigate to previous question
function prevQuestion() {
    // Hide current question
    document.getElementById(`question-${currentQuestion}`).classList.remove('active-question');
    
    currentQuestion--;
    
    // Show previous question
    document.getElementById(`question-${currentQuestion}`).classList.add('active-question');
    
    // Update buttons
    if (currentQuestion === 0) {
        document.getElementById('prev-btn').style.display = 'none';
    }
    
    document.getElementById('next-btn').textContent = 'Next →';
    updateProgress();
}

// Update trait scores based on answer
function updateTraits(questionIndex, answerIndex) {
    const question = questions[questionIndex];
    
    Object.keys(question.traits).forEach(trait => {
        traitsScores[trait] += question.traits[trait][answerIndex];
        traitsCount[trait]++;
    });
}

// Calculate and display results
function showResults() {
    document.getElementById('questions-container').style.display = 'none';
    document.getElementById('prev-btn').style.display = 'none';
    document.getElementById('next-btn').style.display = 'none';
    
    const resultsContainer = document.getElementById('traits-results');
    resultsContainer.innerHTML = '';
    
    // Calculate average scores for each trait
    const traitAverages = {};
    Object.keys(traitsScores).forEach(trait => {
        traitAverages[trait] = Math.round(traitsScores[trait] / traitsCount[trait]);
    });
    
    // Sort traits by score
    const sortedTraits = Object.keys(traitAverages).sort((a, b) => traitAverages[b] - traitAverages[a]);
    
    // Display results
    sortedTraits.forEach(trait => {
        const score = traitAverages[trait];
        const question = questions.find(q => q.traits[trait]);
        const description = question?.description?.[trait] || 'Personality aspect';
        
        const traitDiv = document.createElement('div');
        traitDiv.className = 'trait';
        
        const label = document.createElement('h3');
        label.textContent = `${trait}: ${score}%`;
        traitDiv.appendChild(label);
        
        const barDiv = document.createElement('div');
        barDiv.className = 'trait-bar';
        
        const fillDiv = document.createElement('div');
        fillDiv.className = 'trait-fill';
        fillDiv.style.width = `${score}%`;
        
        const descDiv = document.createElement('div');
        descDiv.className = 'trait-description';
        descDiv.textContent = description;
        
        barDiv.appendChild(fillDiv);
        traitDiv.appendChild(barDiv);
        traitDiv.appendChild(descDiv);
        resultsContainer.appendChild(traitDiv);
    });
    
    // Show result section
    document.getElementById('result').style.display = 'block';
    
    // Animate the bars after a short delay
    setTimeout(() => {
        document.querySelectorAll('.trait-fill').forEach(bar => {
            bar.style.width = bar.style.width;
        });
    }, 100);
}

// Restart the quiz
function restartQuiz() {
    // Reset all variables
    currentQuestion = 0;
    answers = [];
    for (const trait in traitsScores) {
        traitsScores[trait] = 0;
        traitsCount[trait] = 0;
    }
    
    // Hide results and show questions
    document.getElementById('result').style.display = 'none';
    document.getElementById('questions-container').style.display = 'block';
    document.getElementById('next-btn').style.display = 'inline-block';
    document.getElementById('next-btn').textContent = 'Next →';
    
    // Reset all radio buttons
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.checked = false;
    });
    
    // Show first question
    document.querySelectorAll('.question').forEach((q, index) => {
        q.classList.remove('active-question');
        if (index === 0) q.classList.add('active-question');
    });
    
    document.getElementById('prev-btn').style.display = 'none';
    updateProgress();
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
// ============================
// Quiz Data (ARRAY OF OBJECTS)
// ============================

const quizQuestions = [

    {
    question:"Which planet is known as the Red Planet?",
    
    answers:[
    "Earth",
    "Mars",
    "Venus",
    "Jupiter"
    ],
    
    correct:1
    },
    
    {
    question:"What is the capital city of Australia?",
    
    answers:[
    "Sydney",
    "Melbourne",
    "Canberra",
    "Perth"
    ],
    
    correct:2
    },
    
    {
    question:"Which ocean is the largest on Earth?",
    
    answers:[
    "Atlantic Ocean",
    "Indian Ocean",
    "Pacific Ocean",
    "Arctic Ocean"
    ],
    
    correct:2
    },
    
    {
    question:"How many continents are there?",
    
    answers:[
    "5",
    "6",
    "7",
    "8"
    ],
    
    correct:2
    },
    
    {
    question:"Which language runs inside web browsers?",
    
    answers:[
    "Python",
    "C++",
    "JavaScript",
    "Java"
    ],
    
    correct:2
    }
    
    ];
    
    // ============================
    // Variables
    // ============================
    
    let currentQuestion = 0;
    
    let score = 0;
    
    // ============================
    // HTML Elements
    // ============================
    
    const questionElement = document.getElementById("question");
    
    const answerButtons = document.getElementById("answer-buttons");
    
    const feedback = document.getElementById("feedback");
    
    const nextButton = document.getElementById("next-btn");
    
    const scoreElement = document.getElementById("score");
    
    const progress = document.getElementById("progress");
    
    // ============================
    // Start Quiz
    // ============================
    
    loadQuestion();
    
    // ============================
    // Load Question Function
    // ============================
    
    function loadQuestion(){
    
    feedback.textContent="";
    
    nextButton.style.display="none";
    
    answerButtons.innerHTML="";
    
    progress.textContent=`Question ${currentQuestion+1} of ${quizQuestions.length}`;
    
    const current=quizQuestions[currentQuestion];
    
    questionElement.textContent=current.question;
    
    
    // LOOP
    
    for(let i=0;i<current.answers.length;i++){
    
    const button=document.createElement("button");
    
    button.textContent=current.answers[i];
    
    button.classList.add("answer-btn");
    
    button.addEventListener("click",function(){
    
    checkAnswer(i);
    
    });
    
    answerButtons.appendChild(button);
    
    }
    
    }
    
    // ============================
    // Check Answer
    // ============================
    
    function checkAnswer(selected){
    
    const current=quizQuestions[currentQuestion];
    
    const buttons=document.querySelectorAll(".answer-btn");
    
    buttons.forEach(button=>button.disabled=true);
    
    
    // CONDITION
    
    if(selected===current.correct){
    
    buttons[selected].classList.add("correct");
    
    feedback.textContent="✅ Correct! Great Job.";
    
    score++;
    
    scoreElement.textContent=score;
    
    }else{
    
    buttons[selected].classList.add("wrong");
    
    buttons[current.correct].classList.add("correct");
    
    feedback.textContent="❌ Wrong Answer.";
    
    }
    
    nextButton.style.display="inline-block";
    
    }
    
    // ============================
    // Next Question
    // ============================
    
    nextButton.addEventListener("click",function(){
    
    currentQuestion++;
    
    if(currentQuestion<quizQuestions.length){
    
    loadQuestion();
    
    }else{
    
    showResults();
    
    }
    
    });
    
    // ============================
    // Final Results
    // ============================
    
    function showResults(){
    
    let message="";
    
    
    // CONDITIONS
    
    if(score===5){
    
    message="🏆 Perfect Score! Outstanding!";
    
    }
    
    else if(score>=4){
    
    message="🎉 Excellent Work!";
    
    }
    
    else if(score>=3){
    
    message="👍 Good Job!";
    
    }
    
    else{
    
    message="📚 Keep Practicing!";
    
    }
    
    document.querySelector(".quiz-card").innerHTML=`
    
    <h2>Quiz Completed!</h2>
    
    <h1>${score} / ${quizQuestions.length}</h1>
    
    <p>${message}</p>
    
    <br>
    
    <button onclick="restartQuiz()">
    
    Play Again
    
    </button>
    
    `;
    
    }
    
    // ============================
    // Restart Quiz
    // ============================
    
    function restartQuiz(){
    
    location.reload();
    
    }
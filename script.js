const quizData = [

{
    question:"Who is known as the Father of Computer?",
    options:[
        "Charles Babbage",
        "Bill Gates",
        "Steve Jobs",
        "Alan Turing"
    ],
    answer:"Charles Babbage"
},

{
    question:"What does CPU stand for?",
    options:[
        "Central Processing Unit",
        "Computer Processing Unit",
        "Central Program Utility",
        "Control Processing Unit"
    ],
    answer:"Central Processing Unit"
},

{
    question:"HTML is used for?",
    options:[
        "Database",
        "Web Structure",
        "Operating System",
        "Networking"
    ],
    answer:"Web Structure"
},

{
    question:"Which language is mainly used for styling webpages?",
    options:[
        "Python",
        "Java",
        "CSS",
        "C++"
    ],
    answer:"CSS"
},

{
    question:"JavaScript is used for?",
    options:[
        "Making webpages interactive",
        "Creating databases",
        "Installing software",
        "Managing hardware"
    ],
    answer:"Making webpages interactive"
}

];

let currentQuestion = 0;
let score = 0;

const questionElement =
document.getElementById("question");

const optionsElement =
document.getElementById("options");

const nextBtn =
document.getElementById("nextBtn");

loadQuestion();

function loadQuestion(){

    const q = quizData[currentQuestion];

    questionElement.textContent =
    q.question;

    optionsElement.innerHTML = "";

    q.options.forEach(option => {

        const button =
        document.createElement("button");

        button.textContent = option;

        button.classList.add("option");

        button.onclick = () =>
        selectAnswer(option);

        optionsElement.appendChild(button);
    });
}

function selectAnswer(selected){

    const correct =
    quizData[currentQuestion].answer;

    Array.from(optionsElement.children)
    .forEach(btn => {

        btn.disabled = true;

        if(btn.textContent === correct){
            btn.classList.add("correct");
        }

        if(
            btn.textContent === selected &&
            selected !== correct
        ){
            btn.classList.add("wrong");
        }
    });

    if(selected === correct){
        score++;
    }
}

nextBtn.addEventListener("click",()=>{

    currentQuestion++;

    if(currentQuestion < quizData.length){

        loadQuestion();
    }
    else{

        document.getElementById(
            "quiz-box"
        ).classList.add("hidden");

        document.getElementById(
            "result-box"
        ).classList.remove("hidden");

        document.getElementById("score")
        .textContent =
        `Your Score: ${score}/${quizData.length}`;
    }
});

function restartQuiz(){

    currentQuestion = 0;
    score = 0;

    document.getElementById(
        "quiz-box"
    ).classList.remove("hidden");

    document.getElementById(
        "result-box"
    ).classList.add("hidden");

    loadQuestion();
}

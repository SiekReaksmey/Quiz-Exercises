$(document).ready(function(){
    var btnStart = $("#start-btn");
    var quiz_screen = $("#quiz-screen");
    var startScreen = $("#start-screen");
    var total_question = $("#total_question");
    var titleQuestion = $("#question-text");
    var listAnswer = $("#answers-container");
    var resultl_screen = $("#resultl-screen");
    var final_score = $("#final-score");
    var max_score = $("#max-score");
    var restart_btn = $("#restart-btn");
    var progress = $("#progress");
    let currentQuestion = $("#current-question");
    let getScore = $("#score");
    let count = 1;
    let score = 0;
    var texts = "";
    let progressPercent;
    var endScreen = $("#resultl-screen");
    const questionArray = [
        {
            id: 1,
            question: "What does HTML stand for?",
            answer:[
                {text:"Hyper Trainer Marking Language",correct:false},
                {text:"Hyper Text Markup Language",correct:true},
                {text:"High Text Machine Language",correct: false},
                {text:"Hyper Tool Multi Language",correct:false}
            ]
        },
        {
            id:2,
            question: "Which JavaScript method is used to select an element by ID?",
            answer:[
                {text:"querySelectorAll()",correct:false},
                {text:"getElementsByClassName()",correct:false},
                {text:"getElementById()",correct: true},
                {text:"getElementsByTagName()",correct:false}  
            ]
        },
        {
            id:3,
            question: "What is the capital of France?",
            answer:[
                {text:"Berlin",correct:false},
                {text:"Madrid",correct:false},
                {text:"Paris",correct: true},
                {text:"Rome",correct:false}  
            ]
        },
        {
            id:4,
            question: "Which of the following is a programming language?",
            answer:[
                {text:"HTML",correct:false},
                {text:"Python",correct:true},
                {text:"CSS",correct: false},
                {text:"SQL Server",correct:false}  
            ]
        },
        {
            id:5,
            question: "What is the chemical symbol for water?",
            answer:[
                {text:"O2",correct:false},
                {text:"CO2",correct:false},
                {text:"H2O",correct: true},
                {text:"NaCl",correct:false}  
            ]
        }
    ];
    btnStart.on('click',function(){
        startScreen.hide();
        quiz_screen.show();
        count = 1;
        endScreen.hide();
        loadQuestion(count);
    })

    function loadQuestion(count){
        texts = "";
        currentQuestion.text(count)
        for(let i = 0 ; i < questionArray.length ; i++){
            total_question.text(questionArray.length);
            if(questionArray[i].id == count){
                titleQuestion.text(questionArray[i].question);
                for(let j = 0 ; j < questionArray[i].answer.length ; j++){
                    texts += `<div class="txtAnswer answer-btn" data-id="${j+1}" value="${questionArray[i].answer[j].correct}">${questionArray[i].answer[j].text}</div>`
                    progressPercent = (count / questionArray.length) * 100;
                    progress.css("width",progressPercent +"%");
                } 
                listAnswer.html(texts) 
            }
        }
    }
    listAnswer.on('click','.answer-btn',function(){
        let checkAnswer = $(this).attr("value");
        count++;
        if(checkAnswer == "true"){
            $(this).addClass("correct");  
            score++;
            getScore.text(score);
        }else{
            $(this).addClass("incorrect");
        }
        setTimeout(function(){
            loadQuestion(count);
            if(progressPercent === 100 && listAnswer.children().hasClass('incorrect') || listAnswer.children().hasClass('correct')){
                final_score.text(score);
                max_score.text(questionArray.length);
                quiz_screen.hide();
                resultl_screen.show();
                count = 0;
            }
        },1000);
        $(this).siblings(".answer-btn").prop("disabled",true);
        
    })
    restart_btn.on('click',function(){
        count = 1;
        score = 0;
        getScore.text(score);
        quiz_screen.show();
        loadQuestion(count)
        endScreen.hide();
    })
    
})
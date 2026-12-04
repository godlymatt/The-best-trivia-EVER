import { questions as startingQuestions } from "./questions.js";

"use strict";


document.addEventListener("DOMContentLoaded", () => {
    let questions = startingQuestions
    function shuffle(questions) {
        for (let i = questions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [questions[i], questions[j]] = [questions[j], questions[i]];
        }
        return questions;
    }

    let questionCounter = document.getElementById("question-counter");
    let scoreCounter = document.getElementById("score-display");
    let questionImage = document.getElementById("question-image");
    let questionText = document.getElementById("question-text");
    let feedbackText = document.getElementById("quiz-feedback");
    let quizSection = document.getElementById("quiz-section");
    let resultsSection = document.getElementById("results-section");

    const answerButton = document.getElementById("submit-answer-btn");
    const playAgainButton = document.getElementById("play-again-btn");
    const addQuestion = document.getElementById("add-question-form");

    let score = 0;
    //let stageIndex = 0;
    let stage = 0;
    let gameStarted = false;
    let shuffledQuestions = shuffle(questions);

    const checkAnswer = ()=> {
        let selectedAnswer = document.querySelector('input[name="answer"]:checked')
        if (selectedAnswer.nextElementSibling.textContent == shuffledQuestions[stage].correct) {
            score += 1;
            scoreCounter.textContent = `SCORE: ${score}`;   
        }
        console.log(selectedAnswer.nextElementSibling.textContent);
    }

    const setupQuestion = () => {
        questionText.textContent = shuffledQuestions[stage].question;
        questionImage.src = shuffledQuestions[stage].image;
        questionCounter.textContent = `STAGE ${stage+1} / 10`
        answerButton.textContent = "LOCK IN ANSWER"
        
        // console.log(selectedAnswer.nextElementSibling.textContent);

        let answers = shuffledQuestions[stage].wrong;
        answers.push(shuffledQuestions[stage].correct)
        let shuffledAnswers = shuffle(answers);
        console.log(shuffledAnswers);
        console.log(shuffledQuestions[stage].correct)
        
        document.getElementById("choice-0").textContent = shuffledAnswers[0];
        document.getElementById("choice-1").textContent = shuffledAnswers[1];
        document.getElementById("choice-2").textContent = shuffledAnswers[2];
        document.getElementById("choice-3").textContent = shuffledAnswers[3];

    }

    answerButton.addEventListener("click", (evt) => {
        // console.log("Click works");
        // console.log(shuffledQuestions);
        evt.preventDefault();
        feedbackText.textContent = "";
        let checkedAnswer = document.querySelector('input[name="answer"]:checked')
        if (!checkedAnswer && gameStarted ) {
            feedbackText.textContent = "You Must Select an Answer";
        } else if( !gameStarted) {
            gameStarted = true;
            setupQuestion();
        } 
        else {
            checkAnswer();
            stage += 1;
            setupQuestion();
            
            if (stage >= 10) {
                quizSection.classList.add('is-hidden');
                resultsSection.classList.remove('is-hidden');
                document.getElementById("final-score-text").textContent = `You answered ${score} out of 10 correctly!`;
                playAgainButton.addEventListener("click", () => {
                    console.log("click works");
                    window.location.reload();
                });
                
            };
            if (checkedAnswer) {
                checkedAnswer.checked = false;
            };
        }

    });

    

    addQuestion.addEventListener("submit", (evt) => {
        evt.preventDefault()

        const savedQuestions = JSON.parse(localStorage.getItem("customQuestions")) || [];
        
        let customQuestion = document.getElementById("new-question").value;
        let optionA = document.getElementById("option-a").value;
        let optionB = document.getElementById("option-b").value;
        let optionC = document.getElementById("option-c").value;
        let optionD = document.getElementById("option-d").value;
        let dropDown = document.getElementById("correct-answer").value;
        console.log(optionA);
        console.log(dropDown);
        let questionlist = [optionA,optionB,optionC,optionD];

        const getCorrect = () =>{
            questionlist.forEach((v, i) => {
            console.log(i)
            if (dropDown == i) {
                let correctAnswer = questionlist.splice(i, 1)
                return correctAnswer;
            }
        })
        }
        
        let correctAnswer = getCorrect();

        let customImage = document.getElementById("question-image-url");

        console.log("Submit works");

        let newQuestion = {
            question: customQuestion,
            correct: correctAnswer,
            wrong: questionlist,
            image: customImage
        }

        console.log(newQuestion);
        

        savedQuestions.push(newQuestion);
        localStorage.setItem("customQuestions", JSON.stringify(savedQuestions));
    });
});
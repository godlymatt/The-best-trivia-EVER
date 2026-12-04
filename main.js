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

    const answerButton = document.getElementById("submit-answer-btn");
    // const playAgainButton = document.getElementById("play-again-button");
    const addQuestion = document.getElementById("add-question-form");

    let score = 0;
    let stageIndex = 0;
    let stage = 0;
    let shuffledQuestions = shuffle(questions);

    answerButton.addEventListener("click", (evt) => {
        // console.log("Click works");
        // console.log(shuffledQuestions);
        evt.preventDefault();
        stage += 1;
        stageIndex += 1;
        questionText.textContent = shuffledQuestions[stageIndex - 1].question;
        questionImage.src = shuffledQuestions[stageIndex - 1].image;
        questionCounter.textContent = `STAGE ${stage} / 10`
        answerButton.textContent = "LOCK IN ANSWER"

        let answers = shuffledQuestions[stageIndex].wrong;
        answers.push(shuffledQuestions[stageIndex].correct)
        let shuffledAnswers = shuffle(answers);
        console.log(shuffledAnswers);
        document.getElementById("choice-0").textContent = shuffledAnswers[0];
        document.getElementById("choice-1").textContent = shuffledAnswers[1];
        document.getElementById("choice-2").textContent = shuffledAnswers[2];
        document.getElementById("choice-3").textContent = shuffledAnswers[3];

    });

    /*playAgainButton.addEventListener("click", () => {
        console.log("click works");

    });*/

    addQuestion.addEventListener("submit", (evt) => {
        evt.preventDefault()

        const savedQuestions = JSON.parse(localStorage.getItem("customQuestions")) || [];
        let customQuestion = document.getElementById("new-question").value;
        let optionA = document.getElementById("option-a").value;
        let optionB = document.getElementById("option-b").value;
        let optionC = document.getElementById("option-c").value;
        let optionD = document.getElementById("option-d").value;
        let customImage = document.getElementById("question-image-url");

        console.log("Submit works");

        let newQuestion = {
            question: customQuestion,
            correct: "",
            wrong: [],
            image: customImage
        }

        savedQuestions.push(newQuestion);
        localStorage.setItem("customQuestions", JSON.stringify(savedQuestions));
    });
});
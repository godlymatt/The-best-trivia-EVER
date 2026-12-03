import { questions as startingQuestions } from "./questions.js";

"use strict";

const getElement = (selector) => document.querySelector(selector);

document.addEventListener("DOMContentLoaded", () => {
    let score = 0;
    let questions = []

    const questionCounter = document.getElement("#question-counter");
    const scoreCounter = document.getElement("#score-display");
    const questionImage = document.getElement("#question-image");
    const questionText = document.getElement("#question-text");
    const feedbackText = document.getElement("#quiz-feedback");

    const answerButton = getElement("#quiz-form");
    const playAgainButton = getElement("#play-again-button");
    const addQuestion = getElement("#add-question-form");

    answerButton.addEventListener("submit", (evt) => {
        console.log("Click works");

    });

    playAgainButton.addEventListener("click", () => {
        console.log("click works");

    });

    addQuestion.addEventListener("submit", (evt) => {
        console.log("Submit works");
        let newQuestion = {
            question: "",
            correct: "",
            wrong: "",
            image: ""
        }
    });
});
import { questions } from "./questions.js";

"use strict";

const getElement = (selector) => document.querySelector(selector);

document.addEventListener("DOMContentLoaded", () => {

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

    });
});
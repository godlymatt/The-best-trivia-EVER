"use strict";

const getElement = (selector) => document.querySelector(selector);

const questions = [
    {
        question: "When did Super Mario 64 first release in North America?",
        correct: "Sep. 29, 1996",
        wrong: ["June 23, 1996", "Dec. 15, 1996", "Mar. 1, 1997"]
    },
    {
        question: "What is the first item that Link obtains in Zelda II: The Adventure of Link?",
        correct: "Candle",
        wrong: ["Sword", "Bow", "AK-47"]
    },
    {
        question: "What was the very first appearance of Mario?",
        correct: "Donkey Kong",
        wrong: ["Super Mario Bros.(NES)", "The Legend of Zelda(NES)", "BurgerTime(NES)"]
    },
    {
        question: "In the arcade game Centipede what shouldn't you do?",
        correct: "Shoot the body",
        wrong: ["Shoot the head", "Destroy the mushrooms", "Kill other critters"]
    },
    {
        questsion: "What system did the first Sonic the Hedgehog game come out on?",
        correct: "Sega Genesis",
        wrong: ["SNES", "Game Boy", "Sega Master System"]
    },
    {
        question: "Which name is a name of one of the ghosts from PAC-MAN?",
        correct: "Clyde",
        wrong: ["Kicky", "Sticky", "Joe"]
    },
    {
        question: "What was the first video game ever?",
        correct: "Tennis for Two",
        wrong: ["Pong", "Periscope", "Computer Space"]
    },
    {
        question: "What character did Shigeru Miyamoto create?",
        correct: "Mario",
        wrong: ["Sonic", "BomberMan", "QBert"]
    }
]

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
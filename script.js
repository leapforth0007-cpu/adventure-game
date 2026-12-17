// Author: Jaskeerat Singh
// Assignment 2 - The Midnight Radio Station

let currentState = "start";

const question = document.getElementById("question");
const answers = document.getElementById("answers");
const restartButton = document.getElementById("restart-btn");

// Create a button for each story choice.
function addAnswerButton(text, nextState) {
    const button = document.createElement("button");

    button.textContent = text;
    button.type = "button";

    button.addEventListener("click", function () {
        currentState = nextState;
        renderQuestion();
    });

    answers.appendChild(button);
}
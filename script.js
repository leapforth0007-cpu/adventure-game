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

// Display the current situation and available choices.
function renderQuestion() {
    answers.textContent = "";

    switch (currentState) {
        case "start":
            question.textContent = "It is midnight in Winnipeg. Suddenly, the radio station loses power and receives a mysterious emergency message. Where will you go?";

            addAnswerButton("Enter the radio room", "radio");
            addAnswerButton("Visit the generator room", "generator");
            addAnswerButton("Go to the rooftop", "rooftop");
            break;

        default:
            question.textContent = "This part of the adventure is under development.";
            break;
    }
}

// Restart the adventure.
restartButton.addEventListener("click", function () {
    currentState = "start";
    renderQuestion();
});

renderQuestion();
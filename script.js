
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

        // Radio room path.
        case "radio":
            question.textContent = "Inside the radio room, you hear a weak voice repeating a series of numbers. What will you do?";

            addAnswerButton("Decode the message", "decode");
            addAnswerButton("Contact another station", "contact");
            break;

        case "decode":
            question.textContent = "The numbers reveal the location of a damaged communication tower. What should you do?";

            addAnswerButton("Investigate the source", "source_found");
            addAnswerButton("Broadcast a warning", "city_warned");
            break;

        case "contact":
            question.textContent = "Another station confirms that emergency communication is failing across the city.";

            addAnswerButton("Request more information", "source_found");
            addAnswerButton("Send an emergency warning", "city_warned");
            break;

        case "source_found":
            question.textContent = "You discover the source of the mysterious transmission and notify the emergency team. You solved the mystery!";
            break;

        case "city_warned":
            question.textContent = "Your emergency warning reaches thousands of people. The city is prepared for the situation. You saved the night!";
            break;

        // Generator room path.
        case "generator":
            question.textContent = "You enter the generator room and notice that the backup power system is not working.";

            addAnswerButton("Inspect the generator", "inspect");
            addAnswerButton("Activate the backup battery", "battery");
            break;

        case "inspect":
            question.textContent = "You discover a damaged generator component. A spare component is available nearby.";

            addAnswerButton("Replace the damaged component", "power_restored");
            addAnswerButton("Save power for communication", "power_saved");
            break;

        case "battery":
            question.textContent = "The backup battery has limited power. You must decide how to use it.";

            addAnswerButton("Power the radio equipment", "power_saved");
            addAnswerButton("Activate the emergency power system", "power_restored");
            break;

        case "power_restored":
            question.textContent = "Electricity returns to the radio station. The station is operational again. Mission successful!";
            break;

        case "power_saved":
            question.textContent = "You keep the emergency radio running until help arrives. Your decision saves the station!";
            break;

        // Rooftop path.
        case "rooftop":
            question.textContent = "You reach the rooftop and notice a damaged antenna and flashing lights in the distance.";

            addAnswerButton("Inspect the antenna", "antenna");
            addAnswerButton("Investigate the flashing lights", "lights");
            break;

        case "antenna":
            question.textContent = "You discover that the winter storm has disconnected the antenna.";

            addAnswerButton("Reconnect the antenna", "signal_restored");
            addAnswerButton("Use the emergency transmitter", "rescue_arrived");
            break;

        case "lights":
            question.textContent = "The flashing lights belong to an emergency rescue vehicle looking for the radio station.";

            addAnswerButton("Send a distress signal", "rescue_arrived");
            addAnswerButton("Restore the radio connection", "signal_restored");
            break;

        case "signal_restored":
            question.textContent = "The radio connection is restored. Emergency messages can reach the city again. Mission accomplished!";
            break;

        case "rescue_arrived":
            question.textContent = "The rescue team receives your signal and arrives at the station. You successfully completed your adventure!";
            break;

        default:
            question.textContent = "Something went wrong. Please restart the adventure.";
            break;
    }
}

// Restart the adventure.
restartButton.addEventListener("click", function () {
    currentState = "start";
    renderQuestion();
});

renderQuestion();

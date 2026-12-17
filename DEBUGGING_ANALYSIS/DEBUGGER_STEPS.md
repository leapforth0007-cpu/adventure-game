# Debugging Analysis

**Author:** Jaskeerat Singh  
**Project:** The Midnight Radio Station

## Breakpoint 1 – Updating the Game State

**Line 19:** `currentState = nextState;`

I selected the radio room button and paused the program at line 19. Before updating the state, the game was on the starting screen. The next state was "radio".

After stepping through the code, currentState changed to "radio". This showed that the game was updating its state based on the selected button.

## Breakpoint 2 – Clearing Previous Choices

**Line 28:** `answers.textContent = "";`

I placed a breakpoint inside the renderQuestion function. Before executing this line, the previous three choice buttons were still visible.

After stepping over the line, the old buttons disappeared. The currentState remained "radio". This showed that the function removes old choices before displaying new ones.

## Breakpoint 3 – Adding New Buttons

**Line 23:** `answers.appendChild(button);`

I placed a breakpoint inside the addAnswerButton function. The currentState was "radio", the nextState was "decode", and the button text was "Decode the message".

After continuing execution, the new radio room buttons appeared on the screen. This showed that the buttons were successfully added to the page. My final screenshot shows the result after
// Select the screen element to update its text
const screen = document.querySelector('.screen');

// Initialize the screen text to empty
screen.innerText = '0';

function insert(value) {
    // 1. Handle Clear Screen (AC)
    if (value === 'AC') {
        screen.innerText = '0';
        return;
    }

    // 2. Handle Evaluation (=)
    if (value === '=') {
        try {
            // eval() parses and calculates the string expression
            let result = eval(screen.innerText);
            
            // Handle edge cases like dividing by zero
            if (result === Infinity || isNaN(result)) {
                screen.innerText = 'Error';
            } else {
                screen.innerText = result;
            }
        } catch (error) {
            screen.innerText = 'Error'; // Catch syntax errors (e.g., "7++2")
        }
        return;
    }

    // 3. Handle ongoing inputs
    if (screen.innerText === '0' || screen.innerText === 'Error') {
        // Replace initial zero or previous error with the new input
        // unless the new input is an operator
        if (['+', '-', '*', '/', '%', '.'].includes(value)) {
            screen.innerText = '0' + value;
        } else {
            screen.innerText = value;
        }
    } else {
        // Otherwise, append the value to the current string
        screen.innerText += value;
    }
}
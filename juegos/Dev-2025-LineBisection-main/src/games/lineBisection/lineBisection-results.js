class LineBisectionResults extends GameResults {
    constructor() {
        super();
        
        this.taskId = Math.random().toString(36).substr(2, 9); // Add random taskId
        this.startDateTime = new Date().toISOString();
        this.endDateTime = null;
        this.result = [];      // Main task results
        this.trialResult = []; // Trial phase results
        this.trialPassed = false;
    }

    // Add result for main task with rounded values (2 decimals)
    addResult(lineId, expectedInput, isCorrect, userInput, responseTime, responseType, lineCoordinates) {
        // If userInput is an object, round both x and y; otherwise, leave as null.
        let roundedUserInput = null;
        let clickPosition = null;
        if (userInput !== null && typeof userInput === 'object') {
            roundedUserInput = Math.round(userInput.x * 100) / 100;
            clickPosition = {
                x: roundedUserInput,
                y: Math.round(userInput.y * 100) / 100
            };
        } else if (userInput !== null) {
            // For backward compatibility if needed.
            roundedUserInput = Math.round(userInput * 100) / 100;
        }
        const divergence = userInput !== null && typeof userInput === 'object'
            ? clickPosition.x - expectedInput
            : roundedUserInput - expectedInput;

        this.result.push({
            lineId,
            expectedInput,
            isCorrect,
            userInput: roundedUserInput,
            clickPosition, // New field with x and y
            divergence,
            responseTime,
            responseType,
            lineCoordinates // Coordenadas de donde estaba la línea
        });
    }

    // Add result for trial phase with rounded values (2 decimals)
    addTrialResult(lineId, expectedInput, isCorrect, userInput, responseTime, responseType, lineCoordinates) {
        let roundedUserInput = null;
        let clickPosition = null;
        if (userInput !== null && typeof userInput === 'object') {
            roundedUserInput = Math.round(userInput.x * 100) / 100;
            clickPosition = {
                x: roundedUserInput,
                y: Math.round(userInput.y * 100) / 100
            };
        } else if (userInput !== null) {
            roundedUserInput = Math.round(userInput * 100) / 100;
        }
        const divergence = userInput !== null && typeof userInput === 'object'
            ? clickPosition.x - expectedInput
            : roundedUserInput - expectedInput;

        this.trialResult.push({
            lineId,
            expectedInput,
            isCorrect,
            userInput: roundedUserInput,
            clickPosition, // New field with x and y
            divergence,
            responseTime,
            responseType,
            lineCoordinates // Coordenadas de donde estaba la línea
        });
    }

    // End the task and set the end date/time
    endTask() {
        this.endDateTime = new Date().toISOString();
    }
}
class DigitSymbolResults extends GameResults {    constructor() {
        super();
        // Use a random 24-character hex string to simulate a MongoID
        this.taskId = [...Array(24)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');
        this.startDateTime = new Date().toISOString(); // ISO8601 UTC
        this.endDateTime = null;
        // Store main and trial results separately
        this.result = {
            digitSymbol: [],
            digitSymbolTrial: []
        };
        this.trialPassed = false;
        // Aggregated metrics for main task after the test
        this.parametros = {
            errors: 0,
            timeTrial: null,
            timePrueba: null,
            totalCorrect: 0
        };
    }    // Add result for task with rounded values (2 decimals)
    addResult(lineId, expectedInput, isCorrect, userInput, responseTime, responseType) {
        // Solo aplicar redondeo si userInput es un número
        const roundedUserInput = (typeof userInput === 'number' && !isNaN(userInput))
            ? Math.round(userInput * 100) / 100
            : userInput;
        
        // Determinar si estamos en el trial o en la prueba principal
        const isTrialMode = Game.runner && Game.runner.executionType === GameRunner.executionType.trial;
        const resultArray = isTrialMode ? this.result.digitSymbolTrial : this.result.digitSymbol;
        
        // Objeto simplificado sin responseTime
        resultArray.push({
            expectedInput,
            isCorrect,
            userInput: roundedUserInput
        });
        
        // Si estamos en el trial y hay suficientes respuestas correctas, considerar como superado
        if (isTrialMode) {
            const correctAnswers = resultArray.filter(r => r.isCorrect).length;
            const totalAnswers = resultArray.length;
            // Considerar el trial superado si al menos el 50% de las respuestas son correctas
            this.trialPassed = (correctAnswers / totalAnswers >= 0.5);
        }
    }    // End the task: set end date/time and aggregate results into a summary
    endTask() {
        this.endDateTime = new Date().toISOString();
        // Determinar si estamos procesando los resultados del trial o la prueba principal
        const isTrialMode = Game.runner && Game.runner.executionType === GameRunner.executionType.trial;
        const resultsTrial = this.result.digitSymbolTrial || [];
        const resultsMain = this.result.digitSymbol || [];
        // Calcular aciertos y tiempo para cada modo
        let totalCorrectTrial = 0, totalCorrectPrueba = 0, totalErrorsTrial = 0, totalErrorsPrueba = 0;
        resultsTrial.forEach(res => {
            if (!res.isCorrect) totalErrorsTrial++;
            if (res.isCorrect) totalCorrectTrial++;
        });
        resultsMain.forEach(res => {
            if (!res.isCorrect) totalErrorsPrueba++;
            if (res.isCorrect) totalCorrectPrueba++;
        });
        // Calcular tiempo para cada modo
        let timeTrial = null, timePrueba = null;
        const gameData = Game.registry.get('gamedata');
        // Trial
        if (resultsTrial.length > 0) {
            const startTrial = new Date(this.startDateTime).getTime();
            const endTrial = new Date(this.endDateTime).getTime();
            let maxTrial = gameData.settings.trial.durationSeconds || 60;
            let totalTimeTrial = Math.min(Math.round((endTrial - startTrial) / 1000), maxTrial);
            const minT = String(Math.floor(totalTimeTrial / 60)).padStart(2, '0');
            const secT = String(totalTimeTrial % 60).padStart(2, '0');
            timeTrial = `${minT}:${secT}`;
        }
        // Main
        if (resultsMain.length > 0) {
            const startMain = new Date(this.startDateTime).getTime();
            const endMain = new Date(this.endDateTime).getTime();
            let maxMain = gameData.settings.main.durationSeconds || 120;
            let totalTimeMain = Math.min(Math.round((endMain - startMain) / 1000), maxMain);
            const minM = String(Math.floor(totalTimeMain / 60)).padStart(2, '0');
            const secM = String(totalTimeMain % 60).padStart(2, '0');
            timePrueba = `${minM}:${secM}`;
        }
        // Suma total
        const totalCorrect = totalCorrectTrial + totalCorrectPrueba;
        this.parametros = {
            timeTrial: timeTrial,
            timePrueba: timePrueba,
            totalCorrectTrial: totalCorrectTrial,
            totalCorrectPrueba: totalCorrectPrueba,
            totalCorrect: totalCorrect
        };
        // Eliminar la propiedad sequence si existe
        if (this.sequence) delete this.sequence;
        // Si estamos en el trial, determinar si se ha superado
        if (isTrialMode) {
            const totalAnswers = resultsTrial.length;
            this.trialPassed = (totalCorrectTrial / Math.max(1, totalAnswers) >= 0.5);
        }
    }
}

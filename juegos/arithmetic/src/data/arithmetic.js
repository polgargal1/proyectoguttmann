Game.registry.set('gamedata', {
    color: "#F2B100",
    controller: ArithmeticController,
    resultsObject: ArithmeticResults,
    presentation: window.arithmeticConfig.presentation, // Use config for presentation
    tutorial: window.arithmeticConfig.tutorial, // Use config for tutorial
    settings: {
        trial: {
            attempts: 1000,
            feedback: window.arithmeticConfig.feedback.trial, // Use config for trial feedback
            sequences: window.arithmeticConfig.sequences.trial, // Use trial sequences
            timeout: window.arithmeticConfig.settings.timeout, // Use config for timeout
            maxConsecutiveMisses: window.arithmeticConfig.settings.maxConsecutiveMisses, // Use config for max misses
            maxConsecutiveErrors: window.arithmeticConfig.settings.maxConsecutiveErrors // Use config for max errors
        },
        main: {            feedback: {
                message: window.arithmeticConfig.feedback.main.message, // Use config for main feedback message
                replacer: function (results) {
                    let resultArray = results.result.trialResult && results.result.trialResult.length > 0 ?
                                      results.result.trialResult : results.result.arithmeticResult;
                    const totalProblems = resultArray.length;
                    if (totalProblems === 0) return [0, 0, false, false];
                    let correctCount = 0;
                    let totalTime = 0;
                    for (let i = 0; i < totalProblems; i++) {
                        if (resultArray[i].type === GameRunner.answerType.correct) {
                            correctCount++;
                        }
                        totalTime += resultArray[i].responseTime;
                    }
                    
                    // Tiempo promedio redondeado a dos decimales
                    const avgTime = Math.round((totalTime / totalProblems) * 100) / 100;
                    
                    return [
                        correctCount,          // Cantidad de respuestas correctas
                        avgTime,               // Tiempo promedio
                        correctCount !== 1,    // Flag para plural de problemas
                        avgTime !== 1          // Flag para plural de segundos
                    ];
                }
            },
            sequences: window.arithmeticConfig.sequences.main // Use main sequences
        }
    },
    preload: function (scene) {
        // Carga aquí los assets necesarios
    }
});

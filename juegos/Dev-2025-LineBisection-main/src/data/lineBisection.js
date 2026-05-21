Game.registry.set('gamedata', {
    color: "#F2B100",
    controller: LineBisectionController,
    resultsObject: LineBisectionResults,
    presentation: {
        label: "Line Bisection",
        message: "Deberás dividir la línea horizontal en dos partes iguales."
    },
    tutorial: [
        {
            message: "A continuación se te presentará una línea horizontal. Deberás dividirla en dos partes iguales tocando la pantalla.",
        },
        {
            message: "Trata de responder lo más RÁPIDO posible.",
        }
    ],
    settings: {
        config: {
            errorRangePercent: 20, // Error range as percentage of line length
            responseTimeoutSeconds: 10 // Timeout for response in seconds
        },
        trial: {
            attempts: 100,
            feedback: {
            error: 'Recuerda que tienes que dividir la línea en dos partes iguales. Vuelve a intentarlo...',
            success: '¡Felicidades! Has superado la prueba con éxito. Comencemos con la evaluación real.'
            },
            sequences: [
            { lineId: 'linea', expectedInput: 0, errorRange: 0.2, posX: window.innerWidth / 2, posY: window.innerHeight / 2 }
            ]
        },
        main: {
            feedback: {
            message: 'Has realizado un {0}% de aciertos en un tiempo medio de {1} segundos.',
            replacer: function (results) {
                    const totalTargets = results.result.length;

                    if (totalTargets === 0) {
                        return [0, 0];
                    }

                    let corrects = 0;
                    let time = 0;

                    for (const result of results.result) {
                        if (result.isCorrect) {
                            corrects++;
                        }
                        time += result.responseTime;
                    }

                    const calculatedCorrect = Math.round((corrects / totalTargets) * 100);
                    const averageTime = Math.round((time / totalTargets) * 100) / 100;

                    return [calculatedCorrect, averageTime];
                }
            },
            sequences: [
                { lineId: 'linea', expectedInput: 0, errorRange: 0.2, posX: window.sequencesConfig.mainSequences[0].posX, posY: window.sequencesConfig.mainSequences[0].posY },   // Top left
                { lineId: 'linea', expectedInput: 0, errorRange: 0.2, posX: window.sequencesConfig.mainSequences[1].posX, posY: window.sequencesConfig.mainSequences[1].posY },   // Top right
                { lineId: 'linea', expectedInput: 0, errorRange: 0.2, posX: window.sequencesConfig.mainSequences[2].posX, posY: window.sequencesConfig.mainSequences[2].posY },   // Center
                { lineId: 'linea', expectedInput: 0, errorRange: 0.2, posX: window.sequencesConfig.mainSequences[3].posX, posY: window.sequencesConfig.mainSequences[3].posY },   // Right center
                { lineId: 'linea', expectedInput: 0, errorRange: 0.2, posX: window.sequencesConfig.mainSequences[4].posX, posY: window.sequencesConfig.mainSequences[4].posY },   // Left center
                { lineId: 'linea', expectedInput: 0, errorRange: 0.2, posX: window.sequencesConfig.mainSequences[5].posX, posY: window.sequencesConfig.mainSequences[5].posY },   // Bottom right
                { lineId: 'linea', expectedInput: 0, errorRange: 0.2, posX: window.sequencesConfig.mainSequences[6].posX, posY: window.sequencesConfig.mainSequences[6].posY }    // Top center
            ]
        }
    },
    preload: function (scene) {
        // Remove image loading
        // scene.load.image('linea', 'assets/linea/linea.png');
        // scene.load.image('linea', 'assets/linea/linea.png');
    }
});
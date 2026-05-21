Game.registry.set('gamedata', {
    color: "#F2B100",
    controller: MemoryBindingController,
    resultsObject: MemoryBindingResults,
    presentation: {
        label: "Memory Binding",
        message: "Decide si ha habido cambios en la segunda matriz de estímulos en comparación con la primera."
    },
    tutorial: [
        {
            message: "Se te presentará una matriz de estímulos seguida de otra matriz. Deberás decidir si hubo cambios entre ambas.",
        },
        {
            message: "Responde lo más rápido posible. Tienes 25 segundos para responder antes de que se registre como 'sin respuesta'.",
        }
    ],
    settings: {
        trial: {
            attempts: 12,
            feedback: {
                error: 'Recuerda observar cuidadosamente los cambios entre las matrices. Inténtalo de nuevo...',
                success: '¡Bien hecho! Has completado la prueba inicial. Ahora comenzaremos con la evaluación real.'
            },
            sequences: window.memoryBindingConfig.trialSequences,
            
        },
        main: {
            feedback: {
                message: 'Has realizado un {0}% de aciertos en un tiempo medio de {1} segundos.',
                replacer: function (results) {
                    const totalTargets = results.result.memoryBinding.length;

                    if (totalTargets === 0) {
                        return [0, '0.00'];
                    }

                    let corrects = 0;
                    let totalResponseTime = 0;

                    for (const result of results.result.memoryBinding) {
                        if (result.isCorrect) {
                            corrects++;
                        }
                        // Parse the responseTime as a float since it's now a formatted string
                        totalResponseTime += parseFloat(result.responseTime);
                    }

                    const calculatedCorrect = Math.round((corrects / totalTargets) * 100);
                    const averageTime = (totalResponseTime / totalTargets).toFixed(2); // Already in seconds

                    return [calculatedCorrect, averageTime];
                }
            },
            sequences: window.memoryBindingConfig.mainSequences,
        }
    },
    correctAnswers: window.memoryBindingConfig.correctAnswers,
    preload: function (scene) {
        // ========== TRIAL ==========
        // Parte 1 Trial
        scene.load.image('trial1.1', 'assets/memoryBinding/trial/parte1/trial1.1.png');
        scene.load.image('trial1.2', 'assets/memoryBinding/trial/parte1/trial1.2.png');
        // Parte 2 Trial
        scene.load.image('trial2.1', 'assets/memoryBinding/trial/parte2/trial2.1.png');
        scene.load.image('trial2.2', 'assets/memoryBinding/trial/parte2/trial2.2.png');
    
        // ========== COLOR ==========
        // Parte 1 Sequencia 1 COLOR
        scene.load.image('color_seq1_part1_1', 'assets/memoryBinding/color/sequencia1/parte1/item5.1.png');
        scene.load.image('color_seq1_part1_2', 'assets/memoryBinding/color/sequencia1/parte1/item5.2.png');
        // Parte 2 Sequencia 1 COLOR
        scene.load.image('color_seq1_part2_1', 'assets/memoryBinding/color/sequencia1/parte2/a5.1.png');
        scene.load.image('color_seq1_part2_2', 'assets/memoryBinding/color/sequencia1/parte2/a5.2.png');
    
        // Parte 1 Sequencia 2 COLOR
        scene.load.image('color_seq2_part1_1', 'assets/memoryBinding/color/sequencia2/parte1/item4.1.png');
        scene.load.image('color_seq2_part1_2', 'assets/memoryBinding/color/sequencia2/parte1/item4.2.png');
        // Parte 2 Sequencia 2 COLOR
        scene.load.image('color_seq2_part2_1', 'assets/memoryBinding/color/sequencia2/parte2/a4.1.png');
        scene.load.image('color_seq2_part2_2', 'assets/memoryBinding/color/sequencia2/parte2/a4.2.png');
    
        // Parte 1 Sequencia 3 COLOR
        scene.load.image('color_seq3_part1_1', 'assets/memoryBinding/color/sequencia3/parte1/item3.1.png');
        scene.load.image('color_seq3_part1_2', 'assets/memoryBinding/color/sequencia3/parte1/item3.2.png');
        // Parte 2 Sequencia 3 COLOR
        scene.load.image('color_seq3_part2_1', 'assets/memoryBinding/color/sequencia3/parte2/a3.1.png');
        scene.load.image('color_seq3_part2_2', 'assets/memoryBinding/color/sequencia3/parte2/a3.2.png');
    
        // Parte 1 Sequencia 4 COLOR
        scene.load.image('color_seq4_part1_1', 'assets/memoryBinding/color/sequencia4/parte1/item5.1.png');
        scene.load.image('color_seq4_part1_2', 'assets/memoryBinding/color/sequencia4/parte1/item5.2.png');
        // Parte 2 Sequencia 4 COLOR
        scene.load.image('color_seq4_part2_1', 'assets/memoryBinding/color/sequencia4/parte2/a5.1.png');
        scene.load.image('color_seq4_part2_2', 'assets/memoryBinding/color/sequencia4/parte2/a5.2.png');
    
        // ========== FORMA ==========
        // Parte 1 Sequencia 1 FORMA
        scene.load.image('shape_seq1_part1_1', 'assets/memoryBinding/forma/sequencia1/parte1/item1.1.png');
        scene.load.image('shape_seq1_part1_2', 'assets/memoryBinding/forma/sequencia1/parte1/item1.2.png');
        // Parte 2 Sequencia 1 FORMA
        scene.load.image('shape_seq1_part2_1', 'assets/memoryBinding/forma/sequencia1/parte2/a1.1.png');
        scene.load.image('shape_seq1_part2_2', 'assets/memoryBinding/forma/sequencia1/parte2/a1.2.png');
    
        // Parte 1 Sequencia 2 FORMA
        scene.load.image('shape_seq2_part1_1', 'assets/memoryBinding/forma/sequencia2/parte1/item2.1.png');
        scene.load.image('shape_seq2_part1_2', 'assets/memoryBinding/forma/sequencia2/parte1/item2.2.png');
        // Parte 2 Sequencia 2 FORMA
        scene.load.image('shape_seq2_part2_1', 'assets/memoryBinding/forma/sequencia2/parte2/a2.1.png');
        scene.load.image('shape_seq2_part2_2', 'assets/memoryBinding/forma/sequencia2/parte2/a2.2.png');
    
        // Parte 1 Sequencia 3 FORMA
        scene.load.image('shape_seq3_part1_1', 'assets/memoryBinding/forma/sequencia3/parte1/item0.1.png');
        scene.load.image('shape_seq3_part1_2', 'assets/memoryBinding/forma/sequencia3/parte1/item0.2.png');
        // Parte 2 Sequencia 3 FORMA
        scene.load.image('shape_seq3_part2_1', 'assets/memoryBinding/forma/sequencia3/parte2/a0.1.png');
        scene.load.image('shape_seq3_part2_2', 'assets/memoryBinding/forma/sequencia3/parte2/a0.2.png');
    
        // Parte 1 Sequencia 4 FORMA
        scene.load.image('shape_seq4_part1_1', 'assets/memoryBinding/forma/sequencia4/parte1/item1.1.png');
        scene.load.image('shape_seq4_part1_2', 'assets/memoryBinding/forma/sequencia4/parte1/item1.2.png');
        // Parte 2 Sequencia 4 FORMA
        scene.load.image('shape_seq4_part2_1', 'assets/memoryBinding/forma/sequencia4/parte2/a1.1.png');
        scene.load.image('shape_seq4_part2_2', 'assets/memoryBinding/forma/sequencia4/parte2/a1.2.png');
    
        // ========== FORMA-COLOR ==========
        // Parte 1 Sequencia 1 FORMA-COLOR
        scene.load.image('shapecolor_seq1_part1_1', 'assets/memoryBinding/forma-color/sequencia1/parte1/item7.1.png');
        scene.load.image('shapecolor_seq1_part1_2', 'assets/memoryBinding/forma-color/sequencia1/parte1/item7.2.png');
        // Parte 2 Sequencia 1 FORMA-COLOR
        scene.load.image('shapecolor_seq1_part2_1', 'assets/memoryBinding/forma-color/sequencia1/parte2/a7.1.png');
        scene.load.image('shapecolor_seq1_part2_2', 'assets/memoryBinding/forma-color/sequencia1/parte2/a7.2.png');
    
        // Parte 1 Sequencia 2 FORMA-COLOR
        scene.load.image('shapecolor_seq2_part1_1', 'assets/memoryBinding/forma-color/sequencia2/parte1/item8.1.png');
        scene.load.image('shapecolor_seq2_part1_2', 'assets/memoryBinding/forma-color/sequencia2/parte1/item8.2.png');
        // Parte 2 Sequencia 2 FORMA-COLOR
        scene.load.image('shapecolor_seq2_part2_1', 'assets/memoryBinding/forma-color/sequencia2/parte2/a8.1.png');
        scene.load.image('shapecolor_seq2_part2_2', 'assets/memoryBinding/forma-color/sequencia2/parte2/a8.2.png');
    
        // Parte 1 Sequencia 3 FORMA-COLOR
        scene.load.image('shapecolor_seq3_part1_1', 'assets/memoryBinding/forma-color/sequencia3/parte1/item6.1.png');
        scene.load.image('shapecolor_seq3_part1_2', 'assets/memoryBinding/forma-color/sequencia3/parte1/item6.2.png');
        // Parte 2 Sequencia 3 FORMA-COLOR
        scene.load.image('shapecolor_seq3_part2_1', 'assets/memoryBinding/forma-color/sequencia3/parte2/a6.1.png');
        scene.load.image('shapecolor_seq3_part2_2', 'assets/memoryBinding/forma-color/sequencia3/parte2/a6.2.png');
    
        // Parte 1 Sequencia 4 FORMA-COLOR
        scene.load.image('shapecolor_seq4_part1_1', 'assets/memoryBinding/forma-color/sequencia4/parte1/item7.1.png');
        scene.load.image('shapecolor_seq4_part1_2', 'assets/memoryBinding/forma-color/sequencia4/parte1/item7.2.png');
        // Parte 2 Sequencia 4 FORMA-COLOR
        scene.load.image('shapecolor_seq4_part2_1', 'assets/memoryBinding/forma-color/sequencia4/parte2/a7.1.png');
        scene.load.image('shapecolor_seq4_part2_2', 'assets/memoryBinding/forma-color/sequencia4/parte2/a7.2.png');

        // Add debug listener to verify image loading
        scene.load.on('filecomplete', function (key) {
        });
    }
});
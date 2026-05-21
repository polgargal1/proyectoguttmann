class MemoryBindingController extends GameController {
    constructor(scene, x, y) {
        super(scene, x, y);
        this.isRunning = false;
        this.currentSequenceIndex = 0;
        this.consecutiveMisses = 0;
        this.consecutiveFails = 0;
        
        // Obtener configuración desde memoryBinding-config.js
        const config = window.memoryBindingConfig.gameSettings;
        this.maxConsecutiveMisses = config.maxConsecutiveMisses;
        this.maxConsecutiveFails = config.maxConsecutiveFails;
        this.stimulusDuration = config.stimulusDuration;
        this.responseTimeout = config.responseTimeout;
        
        this.totalItems = 12;
        this.results = new MemoryBindingResults();
        this.trialPassed = false; // Add this to track if trial is passed
    }

    create() {
        this._createGrid();
    }

    async run(executionType) {
        if (this.isRunning) {
            console.log('🚫 Game is already running, preventing double execution');
            return this.results;
        }
    
        this.isRunning = true;
        const gamedata = Game.registry.get('gamedata');
        const sequences = executionType === 'trial' 
            ? gamedata.settings.trial.sequences 
            : gamedata.settings.main.sequences;
    
        try {
            for (this.currentSequenceIndex = 0; this.currentSequenceIndex < sequences.length; this.currentSequenceIndex++) {
                const sequence = sequences[this.currentSequenceIndex];

                // Mostrar Parte 1
                this.memoryBindingGrid.showImages(sequence.part1, sequence.part2, false);                await this._wait(this.stimulusDuration); // Mostrar Parte 1 durante stimulusDuration ms
                this.memoryBindingGrid.hideImages();

                // Mostrar Parte 2
                this.memoryBindingGrid.showImages(sequence.part1, sequence.part2, true);
                this.memoryBindingGrid.showButtons();

                const { input: userInput, responseTime } = await this._getUserInput(this.responseTimeout); // Get user input and response time
                this.memoryBindingGrid.hideButtons();
                this.memoryBindingGrid.hideImages();

                // Evaluar la respuesta usando correctAnswers en lugar de isDifferent
                const targetWord = sequence.part1.join(',');
                const correctAnswer = gamedata.correctAnswers[targetWord];
                const isCorrect = userInput === correctAnswer;
                
                // Process the result and handle trial feedback
                if (executionType === 'trial') {
                    if (isCorrect) {
                        // Show success feedback for trial
                        this.trialPassed = true;
                        if (this.scene.showFeedback) {
                            await this.scene.showFeedback(gamedata.settings.trial.feedback.success);
                        }
                    } else {
                        // Show error feedback for trial
                        if (this.scene.showFeedback) {
                            await this.scene.showFeedback(gamedata.settings.trial.feedback.error);
                        }
                    }
                }
                
                this._processResult(executionType === 'trial', sequence, isCorrect, userInput, responseTime);

                // If it's a trial and the answer was correct, we can break out of the loop
                if (executionType === 'trial' && isCorrect) {
                    break;
                }

                // Verificar condiciones de finalización
                if (this.consecutiveMisses >= this.maxConsecutiveMisses || this.consecutiveFails >= this.maxConsecutiveFails) {
                    console.log('🚫 Fin del juego: demasiados errores o respuestas omitidas.');
                    break;
                }
            }
        } catch (error) {
            console.error('Error during execution:', error);
        } finally {
            this.isRunning = false;
            this.results.finalize();
            this.results.trialPassed = this.trialPassed; // Update the results with trial status
        }

        return this.results;
    }

    async _getUserInput(timeout) {
        let removeListener;
        const startTime = Date.now(); // Record the start time
        const promise = new Promise((resolve) => {
            this.memoryBindingGrid.listen((input) => {
                const responseTime = Date.now() - startTime; // Calculate response time
                resolve({ input, responseTime });
            });

            // Timeout to register as "MISS" if no response
            setTimeout(() => {
                resolve({ input: 'MISS', responseTime: timeout });
            }, timeout);
        });

        promise.cancel = () => {
            if (removeListener) removeListener();
        };

        return promise;
    }

    _processResult(isTrial, sequence, isCorrect, userInput, responseTime) {
        const targetKey = sequence.part1.join(','); // This is used as key for correctAnswers

        // Determine the type of sequence (e.g., color, shape, etc.)
        let tipoEstimulo = 'unknown';
        if (targetKey.includes('color_seq') && !targetKey.includes('shapecolor')) {
            tipoEstimulo = 'onlyColor';
        } else if (targetKey.includes('shape_seq')) {
            tipoEstimulo = 'onlyShape';
        } else if (targetKey.includes('shapecolor')) {
            tipoEstimulo = 'ShapeColor';
        } else if (targetKey.includes('trial')) {
            tipoEstimulo = 'trial';
        }

        // Create a structured object with all necessary information
        const targetImagesInfo = {
            part1Images: sequence.part1,
            part2Images: sequence.part2,
            targetKey: targetKey,
            tipoEstimulo: tipoEstimulo
        };

        // Log the result to the console with formatted time
        const formattedTime = (responseTime / 1000).toFixed(2);
        if (isCorrect) {
            console.log(`✅ Correct response for ${tipoEstimulo} sequence: ${targetKey} (${formattedTime}s)`);
        } else {
            console.log(`❌ Incorrect response for ${tipoEstimulo} sequence: ${targetKey} (${formattedTime}s)`);
        }

        if (userInput === 'MISS') {
            this.consecutiveMisses++;
            this.consecutiveFails++;
        } else {
            this.consecutiveMisses = 0; // Reset misses if the user responds
            if (isCorrect) {
                this.consecutiveFails = 0; // Reset fails if the response is correct
            } else {
                this.consecutiveFails++;
            }
        }

        // Save the result with the new structure
        this.results.addResult(isTrial, 'memoryBinding', targetImagesInfo, responseTime, userInput);
    }

    _createGrid() {
        this.memoryBindingGrid = new MemoryBindingGrid(this.scene, 0, 0, this.width, this.height, this);
        this.scene.add.existing(this.memoryBindingGrid); // Add to the display list
    }

    _wait(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
}
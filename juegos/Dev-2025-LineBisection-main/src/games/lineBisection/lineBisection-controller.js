class LineBisectionController extends GameController {
    constructor(scene, x, y) {
        super(scene, x, y);
        this.settings = Game.registry.get('gamedata').settings;
        this.config = this.settings.config;
        this.continueButton = null;
        this.hasCreatedElements = false;
        this.timeoutTimer = null; // Timer for timeout
    }

    create() {
        if (this.hasCreatedElements) {
            return;
        }
        this._createGrid();
        this.scene.cameras.main.setBackgroundColor(0xCCCCCC); // Fondo gris
        this.hasCreatedElements = true;
    }

    async run(executionType, data) {
        let resultsObject = executionType === GameRunner.executionType.trial ? this.results.trialResult : this.results.result;
        let sequenceIndex = 0;
        let wrongConsecutiveAnswers = 0;
        let completedSequences = 0;

        return new Promise(async resolve => {
            await this.show();

            while (sequenceIndex < data.length) {
                let sequence = data[sequenceIndex];
                let sequenceType = '';

                // Log which line is being used (only once)
                console.log(`Using line: ${sequence.lineId}`);

                await this.lineBisectionGrid.setLine(sequence.lineId, sequence.posX, sequence.posY);
                await this.lineBisectionGrid.fadeInLine(300);
                await this.delay(300);

                let beforeDatetime = moment();
                let userInput = await this._continueExecution(this.config.responseTimeoutSeconds);
                let afterDatetime = moment();
                let secondsDiff = (afterDatetime.diff(beforeDatetime, 'seconds', true));
                
                const expectedPosition = sequence.expectedInput;
                const errorRange = sequence.errorRange;

                if (userInput === 'incorrect') {
                    sequenceType = GameRunner.answerType.wrong;
                    wrongConsecutiveAnswers++;
                    console.log('❌ INCORRECTO - Fuera del rango permitido');
                } else if (userInput === null) {
                    sequenceType = GameRunner.answerType.missed;
                    wrongConsecutiveAnswers++;
                    console.log('⏰ TIEMPO AGOTADO');                } else {
                    const userPosition = userInput.x; // Ahora userInput es un objeto con x e y
                    const isCorrect = Math.abs(userPosition) <= errorRange;

                    if (isCorrect) {
                        sequenceType = GameRunner.answerType.correct;
                        wrongConsecutiveAnswers = 0;
                        console.log('✅ CORRECTO - Posición:', userPosition.toFixed(2), 'Error permitido:', errorRange);
                    } else {
                        sequenceType = GameRunner.answerType.wrong;
                        wrongConsecutiveAnswers++;
                        console.log('❌ INCORRECTO - Posición:', userPosition.toFixed(2), 'Error permitido:', errorRange);
                    }
                }

                console.log('-------------------');

                completedSequences++;

                await this.lineBisectionGrid.fadeOutLine(300); // Ocultar la línea
                await this.delay(300);

                // Add result - if missed, userPosition is null
                if (executionType === GameRunner.executionType.trial) {
                    this.results.addTrialResult(
                        sequence.lineId, 
                        expectedPosition, 
                        sequenceType === GameRunner.answerType.correct,
                        sequenceType === GameRunner.answerType.missed ? null : userInput,
                        secondsDiff,
                        sequenceType,
                        { x: this.lineBisectionGrid.safeX, y: this.lineBisectionGrid.safeY } // Agrega las coordenadas de la línea
                    );
                } else {
                    this.results.addResult(
                        sequence.lineId, 
                        expectedPosition, 
                        sequenceType === GameRunner.answerType.correct,
                        sequenceType === GameRunner.answerType.missed ? null : userInput,
                        secondsDiff,
                        sequenceType,
                        { x: this.lineBisectionGrid.safeX, y: this.lineBisectionGrid.safeY } // Agrega las coordenadas de la línea
                    );
                }

                if (executionType === GameRunner.executionType.trial && !(this.results.trialPassed = sequenceType === GameRunner.answerType.correct))
                    break;

                if (wrongConsecutiveAnswers === 3)
                    break;

                sequenceIndex++;
                if (sequenceIndex < data.length) {
                    await this.delay(1000);
                }
            }

            this.lineBisectionGrid.hideLine();

            if (completedSequences === data.length) {
                this.results.completed = true;
            } else {
                this.results.completed = false;
            }

            this.results.endTask();
            resolve(this.results);
        });
    }

    async _continueExecution(timeoutSeconds = 10) {
        return new Promise(async resolve => {
            // Timeout to resolve null if no response
            this.timeoutTimer = setTimeout(() => {
                this.scene.input.off('pointerdown', this.pointerHandler);
                console.log('⏰ TIEMPO AGOTADO');
                resolve(null);
            }, timeoutSeconds * 1000);
            
            // Pointer event handler updated to use correct margins
            this.pointerHandler = (pointer) => {
                const safeX = this.lineBisectionGrid.safeX;
                const safeY = this.lineBisectionGrid.safeY;
                const clickX = pointer.x;
                const clickY = pointer.y;
                
                // Use consistent error margins based on line dimensions
                const errorRangeWidth = 700;  // 140 px total (10% a cada lado)
                const errorRangeHeight = 6 * 5; // 12 px total (doble grosor de la línea)
	
                const normalizedPositionX = (clickX - safeX) / (errorRangeWidth / 2);
                const normalizedPositionY = (clickY - safeY) / (errorRangeHeight / 2);
                
                const roundedPositionX = Math.round(normalizedPositionX * 100) / 100;
                const roundedPositionY = Math.round(normalizedPositionY * 100) / 100;
	
                // Se elimina el log duplicado de Expected position
                // console.log(`Expected position: (0, 0)`);
                console.log(`User clicked at position: (${roundedPositionX}, ${roundedPositionY})`);
                  clearTimeout(this.timeoutTimer);
                this.scene.input.off('pointerdown', this.pointerHandler);
	
                // Check if the click is within the allowed normalized error (<= 1 en ambos ejes)
                const isCorrect = (Math.abs(normalizedPositionX) <= 1) && (Math.abs(normalizedPositionY) <= 1);
                resolve(isCorrect ? { x: roundedPositionX, y: roundedPositionY } : 'incorrect');
            };
            
            // Remove any previous listeners and add the updated listener
            this.scene.input.off('pointerdown', this.pointerHandler);
            this.scene.input.on('pointerdown', this.pointerHandler);
        });
    }

    saveResults(resultsObject, type, lineId, time, inputAnswer) {
        resultsObject.push({
            type,
            lineId,
            time,
            inputAnswer
        });
    }

    _createGrid() {
        this.lineBisectionGrid = new LineBisectionGrid(this.scene, 0, 0, this.width, this.height, this);
    }
}
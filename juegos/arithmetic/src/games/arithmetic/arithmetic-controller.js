class ArithmeticController extends GameController {
    constructor(scene, x, y) {
        super(scene, x, y);
        this.isRunning = false;
    }

    create() {
        this._createGrid();
    }    async run(executionType, data) {
        if (this.isRunning) {
            console.log('⚠️ ADVERTENCIA: El juego ya está en ejecución, evitando ejecución doble');
            return this.results;
        }
        
        this.isRunning = true;
        this.currentExecutionType = executionType; // Guardar el tipo de ejecución actual
        
        try {
            let sequenceIndex = 0; // Start from the first trial
            let wrongConsecutiveAnswers = 0;
            let completedTrials = 0; // Tracks completed trials
            // Obtenemos los tiempos por defecto de la configuración
            const defaultDisplayTime = window.arithmeticConfig.settings.displayTime;
            const defaultAnswerTime = window.arithmeticConfig.settings.timeout;

            return new Promise(async resolve => {
                await this.show();
                // Preparar la UI pero sin mostrarla aún
                this.arithmeticGrid.showInput();
                  while (sequenceIndex < data.length && sequenceIndex < 12) {                    let trial = data[sequenceIndex];
                    let trialResult = ''; 
                    console.log(`\n📝 PROBLEMA #${sequenceIndex + 1} ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
                    console.log(`📋 ${trial.problem}`);
                    console.log(`🔢 RESULTADO CORRECTO: ${trial.answer}`);
                    
                    // Usamos los tiempos específicos de cada problema o los valores por defecto
                    const displayTime = trial.displayTime || defaultDisplayTime;
                    const answerTime = trial.answerTime || defaultAnswerTime;
                    
                    console.log(`⏱️ Tiempo visualización: ${displayTime/1000}s | Tiempo respuesta: ${answerTime/1000}s`);
                    
                    // Display the math problem with the specific time for this problem
                    // Esto ahora también maneja la visibilidad de la calculadora
                    await this.arithmeticGrid.showProblem(trial.problem, displayTime);
                    
                    // Enable numeric input (ahora la calculadora ya es visible gracias a showProblem)
                    this.arithmeticGrid.enableInput();
                    
                    // Pasar el tiempo de respuesta al grid para control de autorretorno
                    this.arithmeticGrid.answerTimeRemaining = answerTime;
                    
                    let beforeDatetime = moment(); // Datetime before input
                    const userInputPromise = this._continueExecution();
                    
                    // Crear un temporizador que actualice el tiempo restante cada 500ms
                    const updateInterval = 500; // milisegundos
                    let timeElapsed = 0;
                    const timeUpdateTimer = this.scene.time.addEvent({
                        delay: updateInterval,
                        callback: () => {
                            timeElapsed += updateInterval;
                            // Actualizar el tiempo restante en el grid
                            this.arithmeticGrid.updateAnswerTimeRemaining(updateInterval);
                        },
                        callbackScope: this,
                        loop: true
                    });
                    
                    // answerTime es el tiempo total para responder DESPUÉS de que la pregunta desaparece
                    const timeout = new Promise((resolve, reject) => {
                        setTimeout(() => reject(new Error("Tiempo agotado")), answerTime);
                    });
                    let userInput = undefined;
                    try {
                        userInput = await Promise.race([userInputPromise, timeout]);
                    } catch (e) {
                        trialResult = GameRunner.answerType.missed;
                        userInput = undefined;
                        console.log("⌛ TIEMPO AGOTADO: La respuesta se considera como 'perdida'.");
                    } finally {
                        // Detener el temporizador de actualización cuando se obtiene una respuesta o se agota el tiempo
                        if (timeUpdateTimer) {
                            timeUpdateTimer.remove();
                        }
                    }

                    let afterDatetime = moment(); // Datetime after input received
                    this.arithmeticGrid.disableInput();

                    let secondsDiff = afterDatetime.diff(beforeDatetime, 'seconds', true);
                      // Compare the input (converted to Number) with the expected answer
                    if (userInput === undefined) {
                        trialResult = GameRunner.answerType.missed;
                        // Count missed responses as failures                        wrongConsecutiveAnswers++;
                        console.log(`❌ RESPUESTA PERDIDA: ${wrongConsecutiveAnswers} fallos consecutivos`);
                        console.log(`📊 COMPARATIVA: Esperado: ${trial.answer} | Usuario: No respondió`);
                    } else if (Number(userInput) === trial.answer) {
                        trialResult = GameRunner.answerType.correct;                        wrongConsecutiveAnswers = 0;
                        console.log(`✅ RESPUESTA CORRECTA: ¡Bien hecho!`);
                        console.log(`📊 COMPARATIVA: Esperado: ${trial.answer} | Usuario: ${userInput}`);
                    } else {                        trialResult = GameRunner.answerType.wrong;
                        wrongConsecutiveAnswers++;
                        console.log(`❌ RESPUESTA INCORRECTA: ${wrongConsecutiveAnswers} fallos consecutivos`);
                        console.log(`📊 COMPARATIVA: Esperado: ${trial.answer} | Usuario: ${userInput}`);
                    }

                    completedTrials++;
                    this.saveResults(
                        executionType === GameRunner.executionType.trial,
                        trialResult,
                        trial.problem,
                        secondsDiff,
                        userInput,
                        this.arithmeticGrid.wasQuestionRevisited // Nuevo argumento
                    );                    if (executionType === GameRunner.executionType.trial && !(this.results.trialPassed = trialResult === GameRunner.answerType.correct))
                        break;

                    // Terminate the task if user fails 3 consecutive times (wrong or missed answers)
                    if (wrongConsecutiveAnswers === 3) {
                        console.log("🛑 TAREA TERMINADA: Se alcanzaron 3 fallos consecutivos");
                        break;
                    }

                    sequenceIndex++; // Move to the next trial
                }                this.arithmeticGrid.hideInput();
                this.results.completed = (completedTrials === data.length);
                
                // Finalizar resultados una sola vez
                if (!this.results.endDateTime) {
                    this.results.finalize();
                } else {
                    console.log('ℹ️ Los resultados ya se habían finalizado anteriormente.');
                }
                
                resolve(this.results);
            });
        } finally {
            this.isRunning = false;
        }
    }

    async _continueExecution() {
        return new Promise(async resolve => {
            this.arithmeticGrid.listen((userInput) => {
                resolve(userInput);
            });
        });
    }

    saveResults(isTrial, type, problem, time, inputAnswer, wasQuestionRevisited) {
        this.results.addResult(isTrial, type, problem, time, inputAnswer, wasQuestionRevisited);
    }    recordQuestionView() {
        // Determinar si estamos en modo de prueba basado en el tipo de ejecución actual
        const isTrial = this.currentExecutionType === GameRunner.executionType.trial;
        
        // Guardar una referencia al problema actual que estamos revisitando
        const currentProblemText = this.arithmeticGrid.currentProblem;
        
        // Registrar que la pregunta actual ha sido revisitada
        const wasRevisited = this.results.recordQuestionView(isTrial, currentProblemText);
        
        // El índice ya no es relevante aquí, puesto que ahora buscamos por contenido
        // No necesitamos obtener información adicional para el registro, ya que 
        // el método recordQuestionView ahora devuelve la información necesaria
        
        console.log(`🔍 REGISTRO: Usuario revisitó una pregunta (Estado: ${wasRevisited ? 'Revisitada' : 'No registrado'}) - ${isTrial ? 'Modo prueba' : 'Modo principal'}`);
        console.log(`   - Problema actual: "${currentProblemText.substring(0, 40)}..."`);
    }

    _createGrid() {
        this.arithmeticGrid = new ArithmeticGrid(this.scene, 0, 0, this.width, this.height, this);
    }
}
